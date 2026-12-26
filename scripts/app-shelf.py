#!/usr/bin/env python3
"""The app shelf of /app-center/: build src/app-shelf-data.json and public/assets/apps/ from an App Center checkout.

    python3 scripts/app-shelf.py --app-center <checkout of CaramOS-app-center at a release tag> \
        --theme-icons <folder with <icon name>.png>

Every app of the App Center's own list (catalog.json) goes on the shelf with the words its page in the App Center has:
name, one line, size, where it comes from, strong points and things to know. Nothing is written here by hand, so after
an App Center release, run this again and look at the diff. GROUPS below puts each app under one tab; an app that is
in none of them stops the script.

The icons are the App Center's own (128 px, WebP). An app without an icon file shows an icon of the system's theme in the
App Center; --theme-icons has those, saved from a CaramOS computer. The files in /assets are cached for a year, so each
name carries a piece of the picture's checksum.

Needs Pillow, and PyGObject with Rsvg for the SVG icons.
"""

from __future__ import annotations

import argparse
import hashlib
import io
import json
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "src" / "app-shelf-data.json"
ICONS = ROOT / "public" / "assets" / "apps"
SIZE = 128
# Two of each are enough on the web page; the App Center shows them all.
POINTS = 2

# The first tab: apps most people know by name, in the order they show. The English page has its own.
FAMILIAR = {
    "vi": """zalo-full google-chrome coccoc telegram zoom teams onlyoffice wps-office chitup-office libreoffice
        gimp vlc spotify obs-studio discord line chatgpt vscode geogebra gcompris turbowarp notion dropbox teamviewer""".split(),
    "en": """google-chrome firefox telegram discord signal slack zoom teams onlyoffice libreoffice thunderbird obsidian
        gimp inkscape kdenlive obs-studio vlc spotify vscode zed chatgpt claude-desktop dropbox teamviewer""".split(),
}

GROUPS = {
    "office": "onlyoffice wps-office chitup-office libreoffice ms-fonts notion obsidian affine clickup drawio thunderbird",
    "browser": "google-chrome coccoc microsoft-edge brave firefox",
    "chat": "zalo-full telegram zoom teams line discord slack signal element mattermost rocketchat wechat webex",
    "education": """gcompris turbowarp geogebra tuxpaint kolourpaint ktouch klavaro tuxtype minimouse klickety thecolor
        polypad-tangram kturtle thonny stellarium leocad exelearning veyon-4-11 veyon-4-7""",
    "media": "vlc spotify obs-studio kdenlive gimp inkscape vibe",
    "ai": """chatgpt claude-desktop lm-studio anythingllm ollama cherry-studio chatbox open-webui msty-studio pinokio
        stability-matrix""",
    "dev": """vscode zed cursor devin-desktop kiro antigravity-ide android-studio sublime-text sublime-merge gitkraken warp
        claude-code codex copilot-cli antigravity-cli devin-cli kilo cline goose crush opencode opencode-desktop
        docker postman hoppscotch insomnia tabby termius dbeaver beekeeper-studio pgadmin4 mongodb-compass heidisql
        navicat-premium-lite tableplus""",
    "tools": "teamviewer anydesk rustdesk remmina dropbox mega seafile onedrive ventoy waydroid openconnect chinese-input",
    "work": "caramos-business caramos-ky-so ky-so-da-nang vgca-xeonline",
}


def picture(path: Path) -> Image.Image:
    if path.suffix == ".svg":
        import gi
        gi.require_version("Rsvg", "2.0")
        from gi.repository import Rsvg
        import cairo
        surface = cairo.ImageSurface(cairo.FORMAT_ARGB32, SIZE * 2, SIZE * 2)
        area = Rsvg.Rectangle()
        area.x = area.y = 0
        area.width = area.height = SIZE * 2
        Rsvg.Handle.new_from_file(str(path)).render_document(cairo.Context(surface), area)
        data = io.BytesIO()
        surface.write_to_png(data)
        data.seek(0)
        image = Image.open(data)
    else:
        image = Image.open(path)
    image = image.convert("RGBA")
    side = max(image.size)
    square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    square.paste(image, ((side - image.width) // 2, (side - image.height) // 2))
    return square if side == SIZE else square.resize((SIZE, SIZE), Image.LANCZOS)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--app-center", type=Path, required=True)
    parser.add_argument("--theme-icons", type=Path, required=True)
    args = parser.parse_args()
    share = args.app_center / "usr/share/caramos-app-center"
    sys.path.insert(0, str(args.app_center / "usr/lib/python3/dist-packages"))
    from caramos_app_center.catalog import load_catalog

    catalog = load_catalog(share / "catalog.json", share / "recipes")
    raw = {app["id"]: app for app in json.loads((share / "catalog.json").read_text(encoding="utf-8"))["apps"]}
    apps = {app.id: app for app in catalog.apps.values()}
    group_of = {name: group for group, names in GROUPS.items() for name in names.split()}
    missing, unknown = sorted(set(apps) - set(group_of)), sorted((set(group_of) | set(FAMILIAR["vi"]) | set(FAMILIAR["en"])) - set(apps))
    if missing or unknown:
        sys.exit(f"GROUPS: not on the shelf: {missing}; not in the App Center: {unknown}")

    ICONS.mkdir(parents=True, exist_ok=True)
    written, shelf = set(), {}
    for name in group_of:
        app = apps[name]
        path = app.icon_path(share / "icons") or args.theme_icons / f"{raw[name]['icon_name']}.png"
        data = io.BytesIO()
        picture(path).save(data, "WEBP", quality=88, method=6)
        file = f"{name}-{hashlib.sha256(data.getvalue()).hexdigest()[:8]}.webp"
        (ICONS / file).write_bytes(data.getvalue())
        written.add(file)
        entry = {"icon": file, "size": raw[name]["size_mb"], "source": app.source}
        for lang in ("vi", "en"):
            environ = {"LANG": "vi_VN.UTF-8" if lang == "vi" else "en_US.UTF-8"}
            entry[lang] = {
                "name": raw[name].get(f"name_{lang}", raw[name]["name"]),
                "line": app.summary_text(environ),
                "pros": app.pros_list(environ)[:POINTS],
                "cons": app.cons_list(environ)[:POINTS],
            }
        shelf[name] = entry
    for old in ICONS.glob("*.webp"):
        if old.name not in written:
            old.unlink()

    head = (args.app_center / "debian/changelog").read_text(encoding="utf-8").split("(", 1)[1].split(")", 1)[0]
    groups = {"familiar": FAMILIAR, **{group: names.split() for group, names in GROUPS.items()}}
    DATA.write_text(json.dumps({"version": head, "groups": groups, "apps": shelf}, ensure_ascii=False, indent=1) + "\n",
                    encoding="utf-8")
    total = sum((ICONS / file).stat().st_size for file in written)
    print(f"App Center {head}: {len(shelf)} apps, {len(written)} icons, {total // 1024} KB, {DATA.stat().st_size // 1024} KB of words")


if __name__ == "__main__":
    main()
