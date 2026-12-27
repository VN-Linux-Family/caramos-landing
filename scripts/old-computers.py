#!/usr/bin/env python3
"""What the caramos-ota of each CaramOS release does with what this site answers: the proof that a change of the site
keeps the computers that are out there working (server/old-computers.test.mjs reads the result).

    node -e 'import("./server/notices.js").then(async (n) => { const { noticeRows } = await import("./server/fixtures/notice-rows.mjs"); console.log(JSON.stringify({ schema: 1, notices: noticeRows.map(n.publicNotice) })) })' > /tmp/notices.json
    python3 -I scripts/old-computers.py /path/to/CaramOS /tmp/notices.json > server/fixtures/old-computers.json

For every ref (the ota-1.5.x tags, v1.6.0, ota-1.6.0.1, v1.7.0 and any --ref), the package caramos_ota of that ref is
taken out with `git archive` into a folder of its own, and its own code makes:
  - bodies: the daily report (stats.body) for a computer at home, in a lab, in a business, and with each reason of
    auto_update.REASONS and "failed" that the release knows; the site must answer 204 to each and store it as sent;
  - shown: which notices of the given list (notices.parse, notices.applies) a computer of version 1.5.2, 1.7.0.2 and
    2.0.0, Cinnamon and Xfce, with an update waiting or not, would show.
Only Python's own modules; nothing is installed, nothing is sent anywhere. The CaramOS checkout is only read.
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

PACKAGE = "packages/caramos-ota/usr/lib/python3/dist-packages/caramos_ota"
DEFAULT_REFS = ("ota-1.5.2.1", "ota-1.5.2.10", "ota-1.5.3.1", "ota-1.5.4", "ota-1.5.4.1", "ota-1.5.4.2", "ota-1.5.4.12",
                "v1.6.0", "ota-1.6.0.1", "v1.7.0")

# Run inside a fresh interpreter whose path starts at the folder of one ref.
PROBE = r'''
import inspect, json, sys
from datetime import datetime, timedelta, timezone
sys.path.insert(0, sys.argv[1])
document = json.loads(open(sys.argv[2], encoding="utf-8").read())
from caramos_ota import stats, notices
try:
    from caramos_ota.auto_update import REASONS
    reasons = sorted(REASONS) if not isinstance(REASONS, dict) else sorted(REASONS)
except Exception:
    reasons = []
params = inspect.signature(stats.body).parameters
machine, day = "0" * 32, "2026-12-24"
bodies = []
def add(version, edition, where=None, wait=None):
    kwargs = {}
    if "where" in params:
        kwargs["where"] = where
    elif where is not None:
        return
    if "wait" in params:
        kwargs["wait"] = wait
    elif wait is not None:
        return
    bodies.append(json.loads(stats.body(machine, day, version, edition, **kwargs)))
for edition in ("cinnamon", "xfce"):
    add("1.5.2", edition)
add("1.7.0", "cinnamon", ("home", None, None))
add("1.7.0", "xfce", ("school", "teacher", "0123456789abcdef"))
add("1.7.0", "xfce", ("school", "student", None))
add("1.7.0", "cinnamon", ("business", "employee", "fedcba9876543210"))
for wait in [*reasons, "failed"]:
    add("1.6.0", "cinnamon", ("home", None, None), wait)
now = datetime(2026, 12, 24, 3, tzinfo=timezone.utc)
parsed = notices.parse(document)
shown = {}
for version in ("1.5.2", "1.7.0.2", "2.0.0"):
    for edition in ("cinnamon", "xfce"):
        for waiting in (False, True):
            computer = notices.Computer(version, edition, waiting, False)
            key = f"{version} {edition} {'waiting' if waiting else 'idle'}"
            shown[key] = [n.id for n in parsed if notices.applies(n, computer, now)]
print(json.dumps({"parsed": [n.id for n in parsed], "bodies": bodies, "shown": shown, "reasons": reasons}))
'''


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("caramos", type=Path, help="a checkout of VN-Linux-Family/CaramOS (only read)")
    parser.add_argument("notices", type=Path, help="the answer of /api/thong-bao to try, as JSON")
    parser.add_argument("--ref", action="append", default=[], help="another tag or branch to try")
    args = parser.parse_args()
    result = {}
    with tempfile.TemporaryDirectory(prefix="old-computers-") as temporary:
        for ref in (*DEFAULT_REFS, *args.ref):
            commit = subprocess.run(["git", "-C", str(args.caramos), "rev-parse", "--short=12", f"{ref}^{{commit}}"],
                                    check=True, capture_output=True, text=True).stdout.strip()
            folder = Path(temporary) / ref.replace("/", "_")
            folder.mkdir()
            archive = subprocess.run(["git", "-C", str(args.caramos), "archive", ref, PACKAGE], check=True, capture_output=True)
            subprocess.run(["tar", "-x", "-C", str(folder)], input=archive.stdout, check=True)
            site = folder / Path(PACKAGE).parent
            probe = subprocess.run([sys.executable, "-I", "-B", "-c", PROBE, str(site), str(args.notices.resolve())],
                                   check=True, capture_output=True, text=True, cwd=temporary)
            result[ref] = {"commit": commit, **json.loads(probe.stdout)}
    document = json.loads(args.notices.read_text(encoding="utf-8"))
    print(json.dumps({"document": document, "refs": result}, ensure_ascii=False, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
