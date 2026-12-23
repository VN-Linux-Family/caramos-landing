// The App Center page (/app-center/, /en/app-center/), in Vietnamese and English. content.js adds it to copy.vi and
// copy.en as `appcenter`, before its typography pass; the home page's App Center step, the menu and the footer link here.
//
// Facts, checked on 13/12/2026 against App Center v1.4.0 (tag 721c8b1, released 13/12/2026,
// https://github.com/VN-Linux-Family/CaramOS-app-center/releases/tag/v1.4.0):
// - catalog.json: 116 apps; 73 install straight from their developers: 66 from the developer's apt repository, .deb,
//   AppImage, archive or Flatpak repository (source vendor-*) and 7 command-line tools from the developer's GitHub
//   releases (cli). Zalo and OneDrive are community builds.
//   recipes/specs/vscode.json (packages.microsoft.com, key pinned by fingerprint), claude-code.json
//   (downloads.claude.ai), the catalog keywords ("chat công ty", "quản lý học sinh").
// - Search folds case and accents, đ as d (apps_api.py, apt_apps.py, texts.fold); short words match word starts
//   (release notes); the Ubuntu archive list has 1979 apps (CaramOS-app-center#89).
// - Ask for an app, Report this app (log with home, user, host, addresses, e-mails and tokens removed, shown before
//   sending), Startup apps, History (90 days), Cleanup, Back up apps (file or VNLF account, automatic backup),
//   Windows .exe/.msi files: README and the 1.4.0 release notes; vi.po 881/881 strings translated (v1.4.2).
// - 1.4.2 (tag v1.4.2, 14/12/2026): reviews on app pages (CaramOS-app-center#106), opening downloaded .deb and
//   AppImage files (#107), every install source listed with the recommended one preselected and a switch (#111-#113).
//   Local files in the other stores, read 14/12/2026: GNOME Software 51.1 gs-plugin-packagekit.c (.deb, .rpm) and the
//   flatpak plugin; Ubuntu App Center bbc2ed78 app-center.desktop (MimeType .deb); mintinstall 445fde2
//   mintinstall-fp-handler.desktop (.flatpakref, .flatpakrepo only); Discover v6.8.4 discover/CMakeLists.txt (.deb,
//   .rpm, Flatpak). None of the four handles AppImage files.
// - Memory: CaramOS-app-center#89, VM 4 GB / 2 CPU, Cinnamon, cairo, PSS: idle after opening from the menu
//   150–154 → 62–63 MB; after every section and 40 searches 366–419 → 180 MB. CaramOS-app-center#99: cairo and no
//   OpenGL up to 8.5 GiB or without a graphics driver. The other stores were not measured, so no memory comparison.
// - 1.4.4 (released 22/12/2026, in CaramOS 1.6.0), checked on 23/12/2026: catalog.json 117 apps, 74 of them straight
//   from their developers (67 vendor-*, 7 cli); vi.po 920/920; apps_api.py (the list is downloaded, a search with few
//   answers also asks the API); a review needs the app installed and a VNLF account. Memory, the same way as above on a
//   CaramOS 1.6.0 Cinnamon VM with 4 GB at 1280x800, idle: 67-70 MB in three runs.
// - The pictures of the Vietnamese page (public/assets/shots/ac-*): CaramOS 1.6.0 VM, App Center 1.4.4, 23/12/2026.
// - The English page's screenshots: VM caram1.5.4 (CaramOS 1.5.4.8 Cinnamon, App Center 1.4.0, Vietnamese), 13/12/2026; the
//   app-center-1-4-2-* ones: caram1.5.4 (CaramOS 1.5.4 first-login + App Center 1.4.2), 14/12/2026.
// - The other stores (comparison table): read from each one's source code at the version named, 13/12/2026. The
//   sources are listed under the table (`compare.sources`). Unsure cells say "chưa rõ" / "not clear".
const shots = '/assets/screenshots';
// CaramOS 1.6.0 windows on its wallpaper, all the same size (public/assets/shots, each with an -800w copy for phones).
const shot = (name, alt) => [`/assets/shots/${name}.webp`, alt, 1600, 1000];
const anchors = { vendor: 'ban-chinh-hang', search: 'tim-kiem', ask: 'nho-tim', manage: 'quan-ly', light: 'nhe', compare: 'so-sanh', faq: 'hoi-dap' };
const repo = 'https://github.com/VN-Linux-Family/CaramOS-app-center';
const ram = 'https://github.com/VN-Linux-Family/CaramOS-app-center/pull/89';

// The sources of the comparison, the same in both languages: [store, version and date, [[label, url], …]].
const sources = [
  ['GNOME Software', '51.1 (22/10/2026); Ubuntu 24.04: 46.0', [
    ['meson_options.txt', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/meson_options.txt'],
    ['gs-details-page.ui', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/src/gs-details-page.ui'],
    ['gs-plugin-flatpak.c', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/plugins/flatpak/gs-plugin-flatpak.c'],
    ['gs-installed-updates-dialog.ui', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/src/gs-installed-updates-dialog.ui'],
    ['gs-installed-page.ui', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/src/gs-installed-page.ui'],
    ['gs-installed-page.c', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/src/gs-installed-page.c'],
    ['po/vi.po', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/po/vi.po'],
    ['gs-plugin-packagekit.c', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/plugins/packagekit/gs-plugin-packagekit.c'],
  ]],
  ['Ubuntu App Center', 'snap snap-store 2/stable, build 02/12/2026 (commit bbc2ed78)', [
    ['search_provider.dart', 'https://github.com/ubuntu/app-center/blob/bbc2ed78/packages/app_center/lib/search/search_provider.dart'],
    ['app_en.arb', 'https://github.com/ubuntu/app-center/blob/bbc2ed78/packages/app_center/lib/src/l10n/app_en.arb'],
    ['app_vi.arb', 'https://github.com/ubuntu/app-center/blob/bbc2ed78/packages/app_center/lib/src/l10n/app_vi.arb'],
    ['app-center.desktop', 'https://github.com/ubuntu/app-center/blob/bbc2ed78/packages/app_center/assets/app-center.desktop'],
    ['manage_page.dart', 'https://github.com/ubuntu/app-center/blob/bbc2ed78/packages/app_center/lib/manage/manage_page.dart'],
    ['local_deb_providers.dart', 'https://github.com/ubuntu/app-center/blob/bbc2ed78/packages/app_center/lib/manage/local_deb_providers.dart'],
    ['addons_page.dart', 'https://github.com/ubuntu/app-center/blob/bbc2ed78/packages/app_center/lib/addons/addons_page.dart'],
  ]],
  ['Linux Mint Software Manager (mintinstall)', '8.4.0, Linux Mint 22.3', [
    ['mintinstall.py', 'https://github.com/linuxmint/mintinstall/blob/445fde2/usr/lib/linuxmint/mintinstall/mintinstall.py'],
    ['prefs.py', 'https://github.com/linuxmint/mintinstall/blob/445fde2/usr/lib/linuxmint/mintinstall/prefs.py'],
    ['mintinstall-fp-handler.desktop', 'https://github.com/linuxmint/mintinstall/blob/445fde2/usr/share/applications/mintinstall-fp-handler.desktop'],
    ['mintcommon installer/cache.py', 'https://github.com/linuxmint/mint-common/blob/e12b768/usr/lib/python3/dist-packages/mintcommon/installer/cache.py'],
    ['mintupdate', 'https://github.com/linuxmint/mintupdate'],
    ['mintbackup', 'https://github.com/linuxmint/mintbackup'],
    ['Launchpad vi', 'https://translations.launchpad.net/linuxmint/latest/+pots/mintinstall'],
  ]],
  ['KDE Discover', '6.8.4 (01/12/2026)', [
    ['backends/CMakeLists.txt', 'https://invent.kde.org/plasma/discover/-/blob/v6.8.4/libdiscover/backends/CMakeLists.txt'],
    ['discover/CMakeLists.txt', 'https://invent.kde.org/plasma/discover/-/blob/v6.8.4/discover/CMakeLists.txt'],
    ['OdrsReviewsBackend.cpp', 'https://invent.kde.org/plasma/discover/-/blob/v6.8.4/libdiscover/appstream/OdrsReviewsBackend.cpp'],
    ['ApplicationPage.qml', 'https://invent.kde.org/plasma/discover/-/blob/v6.8.4/discover/qml/ApplicationPage.qml'],
    ['PackageKitBackend.cpp', 'https://invent.kde.org/plasma/discover/-/blob/v6.8.4/libdiscover/backends/PackageKitBackend/PackageKitBackend.cpp'],
    ['FlatpakResource.cpp', 'https://invent.kde.org/plasma/discover/-/blob/v6.8.4/libdiscover/backends/FlatpakBackend/FlatpakResource.cpp'],
    ['l10n.kde.org vi', 'https://l10n.kde.org/stats/gui/trunk-kf6/team/vi/discover/'],
  ]],
];

export function appCenterCopy(links) {
  const issues = `${repo}/issues`;
  return {
    vi: {
      seo: {
        title: 'App Center CaramOS: quản lý app 1 chạm',
        description: 'Zalo, Chrome, bộ văn phòng, phần mềm học tập, công cụ lập trình: tìm, cài, gỡ, cập nhật bằng một chạm trong App Center của CaramOS. Thiếu app thì nhờ tìm.',
        image: '/assets/og-app-center-1.4.4.jpg',
        imageAlt: 'App Center CaramOS 1.4: mục Gợi ý với nhóm Bộ ứng dụng văn phòng.',
      },
      // The name of the page in the menu and the breadcrumb.
      navName: 'App Center',
      anchors,
      // Vietnamese is written on its own and kept as short as the pages of parts-content.js: the thing's name, one line,
      // one picture (owner, 22/12/2026). AppCenterPage.jsx draws `sections` and `apps`; the English has the earlier blocks.
      hero: {
        title: 'App Center',
        lead: 'Tìm, cài, cập nhật và gỡ ứng dụng bằng một chạm: Zalo, Chrome, bộ văn phòng, phần mềm học tập…',
        cta: 'Tải CaramOS',
        link: ['So với cửa hàng khác ↓', `#${anchors.compare}`],
        image: shot('app-center', 'App Center tìm văn phòng ra CHITUP Office, WPS Office, LibreOffice, ONLYOFFICE; bên cạnh là danh sách Đã cài với hai lựa chọn Cài lại, Gỡ'),
      },
      sections: [
        { id: 'goi-y', title: 'Gợi ý ứng dụng', lead: 'Chọn theo nhóm văn phòng, chat, học tập, lập trình… rồi cài một lượt.', image: shot('ac-goi-y', 'App Center, mục Gợi ý: nhóm Bộ ứng dụng văn phòng đang mở, đã chọn ONLYOFFICE, nút Cài 1 ứng dụng') },
        { id: anchors.search, title: 'Tìm ứng dụng', lead: 'Gõ tên app hoặc việc cần làm, như “chat công ty”, “trợ lý AI”.', image: shot('ac-tim', 'App Center tìm “chat công ty” ra Zalo, Teams for Linux, Slack, Element; tìm “trợ lý AI” ra LM Studio, AnythingLLM, Cherry Studio, Chatbox') },
        { id: anchors.vendor, title: 'Nguồn cài', lead: 'App nào cũng ghi rõ cài từ đâu. Có nhiều nguồn thì App Center chọn sẵn nơi nên cài.', image: shot('ac-nguon-cai', 'Trang Visual Studio Code đề xuất kho apt của hãng, trang GIMP đề xuất Flathub, nguồn còn lại nằm ở hàng dưới') },
        { id: anchors.manage, title: 'Cập nhật và lịch sử', lead: 'Cập nhật mọi app bằng một nút. Lỡ tay gỡ app thì mở Lịch sử, bấm Cài lại.', image: shot('ac-cap-nhat', 'Mục Cập nhật với nút Cập nhật tất cả; mục Lịch sử có Klavaro vừa gỡ kèm nút Cài lại') },
        { id: 'don-dep', title: 'Khởi động và dọn dẹp', lead: 'Tắt app tự mở khi đăng nhập, xóa tệp thừa để lấy lại chỗ trống.', image: shot('ac-don-dep', 'Mục Khởi động cùng máy với công tắc cho từng app; mục Dọn dẹp báo dọn được khoảng 56 MB') },
        { id: 'sao-luu', title: 'Sao lưu ứng dụng', lead: 'Lưu danh sách app vào tệp hoặc tài khoản VNLF, sang máy mới cài lại một lượt.', image: shot('ac-sao-luu', 'Mục Sao lưu ứng dụng: Lưu ra tệp, Mở tệp để cài lại, hoặc đăng nhập để sao lưu vào tài khoản') },
        { id: anchors.ask, title: 'Nhờ tìm app', lead: 'Thiếu app nào thì gửi tên app đó. Vietnam Linux Family tìm hộ rồi trả lời ngay trong App Center.', image: shot('ac-nho-tim', 'Mục Nhờ tìm app: ô Tên app đã gõ Lark, bên dưới là nút Gửi') },
        { id: 'tep-windows', title: 'Mở tệp cài của Windows', lead: 'Bấm đúp tệp .exe hay .msi, App Center gợi ý app dùng thay trên CaramOS.', image: shot('ac-tep-windows', 'App Center mở tệp LineInst.exe và gợi ý LINE, Telegram, Signal') },
      ],
      apps: {
        id: 'danh-sach',
        title: 'Có những app nào',
        lead: '117 app chọn sẵn, thêm cả kho Flathub và kho Ubuntu.',
        groups: [
          ['Văn phòng', 'ONLYOFFICE, WPS Office, LibreOffice, CHITUP Office'],
          ['Trình duyệt', 'Chrome, Cốc Cốc, Edge, Brave, Firefox'],
          ['Chat, họp', 'Zalo, Telegram, LINE, Zoom, Teams, Slack, Discord'],
          ['Học tập', 'GCompris, GeoGebra, Scratch, Tux Paint, Klavaro'],
          ['Ảnh, nhạc, phim', 'GIMP, Inkscape, Kdenlive, OBS Studio, VLC, Spotify'],
          ['Trợ lý AI', 'ChatGPT, Claude Desktop, LM Studio, AnythingLLM'],
          ['Lập trình', 'VS Code, Zed, Android Studio, Docker, Postman, DBeaver'],
          ['Chữ ký số', 'Ký số CaramOS, Ký số đa năng, VGCA_XeOnline'],
        ],
        note: 'Zalo, Teams và OneDrive là bản do cộng đồng làm, LINE chạy qua Wine.',
      },
      // Short answers of the same comparison the English page has in full; the sources are the same.
      compare: {
        title: 'So với cửa hàng ứng dụng khác',
        lead: 'Đọc từ mã nguồn của từng bên, ngày 13 và 14/12/2026.',
        head: ['', 'App Center CaramOS 1.4', 'GNOME Software 51.1', 'Ubuntu App Center, 12/2026', 'Linux Mint 22.3', 'KDE Discover 6.8.4'],
        rows: [
          ['Nguồn ứng dụng', 'Kho Ubuntu, Flathub, 74 app lấy thẳng từ hãng', 'Kho của bản phân phối, Flatpak', 'Snap, gói deb', 'Kho apt, Flatpak', 'Kho của bản phân phối, Flatpak'],
          ['Cài app Snap', 'Không', 'Tùy bản phân phối', 'Có', 'Không', 'Tùy bản phân phối'],
          ['Mở tệp .deb tải về', 'Có', 'Có', 'Có', 'Không', 'Có'],
          ['Mở tệp AppImage tải về', 'Có', 'Không', 'Không', 'Không', 'Không'],
          ['Gợi ý app thay tệp .exe', 'Có', 'Không', 'Không', 'Không', 'Không'],
          ['Nhờ tìm app còn thiếu', 'Có', 'Không', 'Không', 'Không', 'Không'],
          ['Đánh giá', 'Đọc và viết', 'Đọc và viết', 'Thích, không thích', 'Đọc; viết trên trang web', 'Đọc và viết'],
          ['Lịch sử cài, gỡ', '90 ngày, có nút Cài lại', 'Chỉ các bản cập nhật', 'Không', 'Không', 'Không'],
          ['Tắt app khởi động cùng máy', 'Có', 'Không', 'Không', 'Không', 'Không'],
          ['Dọn dẹp', 'Có', 'Runtime Flatpak thừa', 'Không', 'Trong Trình quản lý cập nhật', 'Không'],
          ['Sao lưu danh sách app', 'Có', 'Không', 'Không', 'Bằng công cụ riêng', 'Không'],
          ['Cập nhật firmware', 'Không', 'Có', 'Bằng ứng dụng riêng', 'Không', 'Có'],
          ['Giao diện tiếng Việt', '100%', '96%', 'Khoảng 15%', '100%', 'Dưới 10%'],
        ],
        sourcesTitle: 'Mã nguồn đã đọc',
        sources,
        notChecked: 'Thấy ô nào sai, bạn báo để bọn mình sửa.',
        report: ['Báo trên GitHub', issues],
      },
      faq: {
        title: 'Câu hỏi thường gặp',
        items: [
          ['App Center có mất tiền không?', 'Không. App Center có sẵn trong CaramOS, miễn phí và mở mã nguồn. Một số app như Slack, Dropbox có gói trả phí của hãng.'],
          ['App Center có tự cập nhật không?', 'Có. Mỗi ngày máy kiểm tra một lần, có bản mới thì tự cài.'],
          ['App Center có nặng máy không?', 'Không. Mở rồi để yên, App Center dùng khoảng 70 MB RAM, đo bản 1.4.4 trên máy ảo 4 GB.'],
          ['Viết đánh giá ở đâu?', 'Ngay trên trang của app, sau khi bạn cài app và đăng nhập tài khoản VNLF.'],
          ['App bị lỗi thì báo ở đâu?', 'Bấm Báo cáo app trên trang của app. Trước khi gửi, bạn xem được hết những gì sẽ gửi đi.'],
          ['App Center gửi gì về máy chủ?', 'Khi bạn tìm, App Center lấy danh sách từ trang ứng dụng VNLF, có lúc gửi từ khóa lên để tìm thêm. Nhờ tìm app gửi tên app và ghi chú bạn gõ; tên app thì ai cũng thấy để tìm hộ. Báo cáo app gửi đúng những gì hiện trong cửa sổ, kèm một mã riêng để câu trả lời về đúng máy.'],
          ['App trên Flathub không có trong danh sách thì cài thế nào?', 'Mở app đó trên apps.vietnamlinuxfamily.net, bấm “Cài trên CaramOS”.'],
        ],
        // The question about memory keeps the address of the section it replaced.
        ids: [undefined, undefined, anchors.light],
      },
      home: { link: 'Xem App Center làm được gì →' },
    },
    en: {
      seo: {
        title: 'CaramOS App Center: manage apps in one click',
        description: 'Chrome, VS Code, Telegram, office suites, learning apps, coding tools: find, install, remove and update them in one click in the CaramOS App Center. Missing an app? Ask for it.',
        image: '/assets/og-app-center-1.4-en.jpg',
        imageAlt: 'CaramOS App Center 1.4: searching for company chat finds Zalo, Slack and Mattermost.',
      },
      navName: 'App Center',
      anchors: { vendor: 'from-developers', search: 'search', ask: 'ask-for-an-app', manage: 'manage', light: 'light', compare: 'compare', faq: 'faq' },
      hero: {
        pain: 'Every app installs a different way',
        title: 'App Center: manage apps in one click',
        lead: 'Chrome, Telegram, office suites, learning apps, even coding tools and AI assistants are all in one search box. Click Install, type your password and you are done. Removing or updating is one click too. The latest version, 1.4.4, came out on 22 December 2026.',
        cta: 'Download CaramOS',
        link: 'See the comparison ↓',
        image: [`${shots}/app-center-1-4-tim-khong-dau.webp`, 'App Center, Find apps: searching for company chat finds Zalo, Teams for Linux, Slack, Element, Mattermost, Rocket.Chat and Webex, each with its source.', 1280, 752],
        caption: 'Searching “chat công ty” (company chat) finds chat apps for work. Every app says where it installs from.',
        facts: [
          ['117 picked apps', 'office, learning, chat, coding, AI assistants'],
          ['Nearly 2,000 apps', 'from the Ubuntu archive, in the same search'],
          ['62 MB', 'of RAM when open and idle, on a 4 GB computer'],
          ['Two languages', 'English and Vietnamese'],
        ],
      },
      vendor: {
        title: 'From Chrome to VS Code, one click to install',
        lead: 'The App Center does the hard part: adding software repositories, checking downloads, installing the libraries an app needs. You click Install and type your password. New versions show under Updates.',
        points: [
          'An app found in several places (the developer, the Ubuntu archive, Flathub) lists them all on its page, the recommended one on top and preselected, with the reason. An installed app can switch to another place.',
          'App pages show the stars and reviews from the VNLF apps site. Signed in with a VNLF account, you can write a review, reply or mark one Helpful from the App Center.',
          'A community build, such as OneDrive, says who packages it, and the App Center asks before installing it.',
          'When an app comes with a checksum, the download is checked against it before installing, and a broken or swapped file is not installed.',
          'After you remove an app, Cleanup can remove what came with it too.',
        ],
        listTitle: 'Some of the apps you can install',
        groups: [
          ['Office and everyday', 'Google Chrome, Microsoft Edge, WPS Office, Zoom, AnyDesk, Ventoy'],
          ['Chat, meetings, files, work', 'Slack, Signal, Element, Mattermost, Rocket.Chat, WeChat, Webex, TeamViewer, Dropbox, MEGA, Seafile, Notion, draw.io, AFFiNE, ClickUp, Vibe'],
          ['AI assistants', 'ChatGPT, Claude Desktop, LM Studio, AnythingLLM, Ollama, Cherry Studio, Chatbox, Open WebUI, Msty Studio, Pinokio, Stability Matrix'],
          ['Coding', 'Visual Studio Code, Zed, Grok Build (Cursor), Devin Desktop, Kiro, Antigravity IDE, Android Studio, Sublime Text, Sublime Merge, GitKraken, Warp'],
          ['Coding in the terminal', 'Claude Code, Codex CLI, GitHub Copilot CLI, Antigravity CLI, Devin CLI, Kilo Code CLI, Cline CLI, Goose, Crush, OpenCode'],
          ['Databases', 'DBeaver Community, Beekeeper Studio, pgAdmin 4, MongoDB Compass, HeidiSQL, Navicat Premium Lite, TablePlus'],
          ['Docker, API testing, SSH', 'Docker Engine, Postman, Hoppscotch, Insomnia, Tabby, Termius'],
          ['Digital signatures, teaching', 'Ký số đa năng (FlyGo), VGCA_XeOnline, eXeLearning'],
        ],
        listNote: 'OneDrive is a community build, and the App Center says so. The full list is in the App Center’s source code.',
        figures: [
          [`${shots}/app-center-1-4-2-nguon-cai.webp`, 'The Visual Studio Code page in App Center 1.4.2 (Vietnamese), Install source: the developer’s apt repository (recommended), the developer’s build, updates itself, about 955 MB; Flathub, sandboxed, not the developer’s build, version 1.150.0, about 289 MB.', 'VS Code comes from two places: Microsoft’s repository is recommended and preselected, Flathub is below.', 1080, 736],
          [`${shots}/app-center-1-4-2-danh-gia.webp`, 'The Scratch page in App Center 1.4.2 (Vietnamese), Reviews: sorted by Newest or Most helpful, one 5-star review with Helpful, Reply and Report buttons.', 'Reviews on an app page. Sign in with a VNLF account to write one.', 1080, 736],
        ],
      },
      search: {
        title: 'Forgot the app’s name? Type the job',
        lead: 'Type what you want to do. Each app carries words people use when they look for it, in English and in Vietnamese, and accents do not matter.',
        points: [
          'One search covers three places: the apps the App Center picked, the apps on the VNLF apps site (from Flathub), and nearly 2,000 apps of the Ubuntu archive.',
          'Apps that come with CaramOS say Installed instead of offering another Flathub copy.',
        ],
        image: [`${shots}/app-center-1-4-tro-ly-ai.webp`, 'The App Center searching for AI assistants: LM Studio, AnythingLLM, Cherry Studio, Chatbox, Zed, Claude Code, Codex CLI, Claude Desktop, ChatGPT, Warp, Crush, Devin CLI, Goose, OpenCode, each with its source.', 1280, 752],
        caption: 'Searching “trợ lý AI”: AI assistants, each saying where it installs from.',
      },
      ask: {
        title: 'Missing an app? Ask for it. Something broken? Report it',
        lead: 'When search finds nothing, click Ask for an app and type its name. The Vietnam Linux Family looks for a build that runs on CaramOS. When there is an answer the App Center tells you at login, with an Install button if the app is now there.',
        points: [
          'Each request shows where it stands: Being looked for, Found, or No Linux version yet.',
          'Asking sends only the app’s name and the note you type. Signed in to a VNLF account, your requests follow the account to your other computers.',
          'Every app page has Report this app: it does not install, does not open, has wrong details, or looks unsafe. An install problem carries that app’s install log, with the computer name, user name, home folder, network addresses and e-mails removed. You see every line before it is sent.',
          'Help others find: see what other CaramOS users need, suggest an app, or write how you got it to work, right in the App Center.',
        ],
        figures: [
          [`${shots}/app-center-1-4-nho-tim.webp`, 'Ask for an app (Vietnamese): Lark typed as the app name, a note field, Send, and Help others find.', 'Ask for an app: type the name, add a note if you like, then Send.', 1280, 560],
          [`${shots}/app-center-1-4-bao-cao.webp`, 'The Report Visual Studio Code dialog (Vietnamese), What will be sent: app, install source, problem, App Center version, CaramOS version, language, free disk space, log.', 'Report this app: before you click Send, you see everything that will be sent.', 1280, 752],
        ],
      },
      manage: {
        title: 'Look after the whole computer: startup, cleanup, history, backup',
        lead: 'The App Center 1.4 sidebar has sections for jobs that used to take several different tools.',
        items: [
          ['Startup apps', 'Everything that starts at login, grouped by what it is. Apps you or CaramOS added have switches. Parts the system needs have none; click one to see what it does.', [`${shots}/app-center-1-4-khoi-dong.webp`, 'Startup apps (Vietnamese): Flameshot on, the Welcome Screen off, apps that start only when turned on inside them, and 21 system parts.', 1280, 752]],
          ['Cleanup', 'Trash, thumbnails, data of removed Flatpak apps, old Linux kernels, libraries of removed apps, downloaded installers, and Flathub runtimes no app needs. Removing the last Flathub app takes its runtimes with it.', [`${shots}/app-center-1-4-don-dep.webp`, 'Cleanup (Vietnamese): Trash, Thumbnails, Unused parts, Downloaded installers 14 MB with a Delete button.', 1280, 440]],
          ['History', 'What was installed, removed and updated in the last 90 days, day by day. A removed app has Install again right there.', [`${shots}/app-center-1-4-lich-su.webp`, 'History, today (Vietnamese): Klavaro removed with Install again, Klavaro installed, Sublime Text installed, 8 system parts updated.', 1280, 370]],
          ['Back up apps', 'Save the list of apps to a small file, or to your VNLF account. On a new computer, open the backup to see which apps will install, which cannot and why; then install them in one go, with one password. With automatic backup on, the account always has this computer’s latest list.', [`${shots}/app-center-1-4-sao-luu.webp`, 'Back up apps (Vietnamese): Save, Open file, back up to the account with Sign in, what a backup holds and what it does not.', 1280, 752]],
          ['Running now', 'What is running on the computer, by RAM, including background parts such as the input method and services. Click one to see what it is; background services can be stopped or restarted right there.', [`${shots}/app-center-1-4-1-dang-chay.webp`, 'Running now (Vietnamese), biggest memory first: the Cinnamon desktop 217 MB, App Center 86 MB, Update Manager, Files, Flameshot, the Vietnamese input method, SSH, CaramOS updates.', 1080, 736]],
          ['Double-click a Windows installer', 'Open an .exe or .msi file and the App Center reads the program name written in it, without running anything, then suggests apps that run on Linux. Apps the App Center has come first: LineInst.exe shows LINE (since 1.4.1), then the apps the community voted for on the VNLF apps site.', [`${shots}/app-center-1-4-1-exe-line.webp`, 'The App Center opening LineInst.exe (Vietnamese): a Windows installer CaramOS cannot install; use on CaramOS: LINE through Wine, Telegram, Signal; vote or suggest another app.', 1080, 736]],
        ],
      },
      light: {
        title: 'Light, even on a 4 GB computer',
        lead: 'Opened from the menu and left idle, the App Center uses 62–63 MB of RAM; version 1.3 used 150–154 MB. After every section and 40 searches it is at 180 MB, where the old one reached 366–419 MB.',
        points: [
          'Measured on 13 December 2026 in a CaramOS Cinnamon virtual machine with 4 GB of RAM, 2 CPUs and no graphics card, as PSS.',
          'With 8 GB of RAM or less, or without a graphics driver, the App Center draws with cairo and does not load OpenGL. On bigger machines with a graphics card, GTK picks, for smoother scrolling.',
          'We have not measured the other app stores on the same machine, so this page does not compare memory with them.',
        ],
        link: ['How it was measured', ram],
      },
      compare: {
        title: 'Compared with GNOME Software, Ubuntu App Center, Linux Mint and KDE Discover',
        lead: 'Compared on 13 and 14 December 2026, from each project’s source code and official documents, at the version in the column heading. Where we are not sure, the cell says “not clear”.',
        head: ['', 'CaramOS App Center 1.4.2', 'GNOME Software 51.1', 'Ubuntu App Center (snap, 12/2026)', 'Software Manager, Linux Mint 22.3', 'KDE Discover 6.8.4'],
        rows: [
          ['Sources in one search', 'Ubuntu archive, Flathub, 74 apps straight from their developers. No Snap.', 'Distribution packages, Flatpak, firmware. Snap off by default; distributions may turn it on.', 'Snap and deb packages, one kind at a time, Snap first. No Flatpak.', 'Apt packages and Flatpak.', 'Distribution packages, Flatpak, Snap, firmware, KDE Store add-ons, as the distribution enables them.'],
          ['Install the developer’s own build (apt repository, .deb, AppImage)', 'Yes, from search: the App Center adds the developer’s repository and shows the source.', 'Opens downloaded .deb and .rpm files. Fedora has a switch for third-party repositories.', 'Opens a downloaded .deb file, with a warning.', 'Shows apps from repositories you added in Software Sources.', 'Opens downloaded .deb and .rpm files. Apt repositories are added with the distribution’s own tool.'],
          ['An app with several builds', 'Lists every source, the recommended one on top; you can switch.', 'One entry; pick the source on the app page.', 'Asks you to choose Snap or deb.', 'Pick the package type on the app page, with a setting for lists.', 'One entry, with a source switcher.'],
          ['Open downloaded .deb and AppImage files', 'Its own page, like an app page; offers the developer’s build first when the App Center has the app; an AppImage can run once without installing.', 'Opens .deb, .rpm and Flatpak bundle files. No AppImage.', 'Opens .deb files. No AppImage.', 'No: the store opens only .flatpakref files. No AppImage.', 'Opens .deb, .rpm and Flatpak bundle files. No AppImage.'],
          ['Search without accents (“tro choi”)', 'Yes, đ included (type d).', 'Yes for apps with AppStream data, except đ.', 'Deb: no. Snap: not clear.', 'No.', 'Not clear: the AppStream library folds accents; not tried in Discover.'],
          ['Ratings and reviews', 'Read and write in the App Center (VNLF account).', 'Yes, read and write (ODRS).', 'Thumbs up or down for snaps.', 'Stars and reviews; reviews are written on Linux Mint’s site.', 'Yes, read and write (ODRS).'],
          ['Firmware updates', 'No.', 'Yes (fwupd).', 'Opens the separate Firmware Updater app.', 'No.', 'Yes (fwupd).'],
          ['Ask the distribution team for a missing app', 'Yes: Ask for an app, with answers and an Install button.', 'No.', 'No.', 'No.', 'No.'],
          ['Report a broken app', 'Report this app goes to the CaramOS team, with an install log stripped of personal details.', 'Link to the app’s own bug tracker.', 'Report a snap for copyright or terms violations, to the Snap Store.', 'No.', 'Link to the app’s own bug tracker.'],
          ['Installed list', 'Everything on the computer, grouped into items, in two tabs: Your apps and System (including Ubuntu packages with no menu entry, runtimes, background services). Each item shows its source, size and RAM.', 'Apps with an AppStream description, in Apps, Web Apps, System Apps and Add-ons. Fonts and codecs are left out.', 'Installed snaps (with a Show system snaps box) and deb packages that have AppStream data.', 'Apps you installed after setting up the computer (apt packages, Flatpak). What came with the system is not listed.', 'Apps and add-ons with AppStream data, and Flatpak runtimes. Packages without AppStream data are not shown.'],
          ['Running now', 'Yes: what is running, with its RAM; background services can be stopped and restarted in the App Center.', 'No.', 'No.', 'No.', 'No.'],
          ['History of installs, removals, updates', '90 days, with Install again.', 'List of installed updates.', 'No.', 'No.', 'No.'],
          ['Cleanup', 'Cleanup: trash, thumbnails, unused kernels and packages, installers, unused Flathub runtimes.', 'Removes unused Flatpak runtimes by itself, at most once a day.', 'No Flatpak, so not applicable.', 'Update Manager removes unused Flatpak runtimes with automatic updates on; the store does not.', 'No.'],
          ['Startup apps', 'Yes: switch login-startup apps on and off, grouped by role. Parts the system needs have no switch; click one to see what it does.', 'No.', 'No.', 'No.', 'No.'],
          ['Back up the app list, reinstall it elsewhere', 'Yes, to a file or the VNLF account, with automatic backup.', 'No.', 'No.', 'Not in the store; Mint’s separate Backup Tool saves the list of apt packages.', 'No.'],
          ['Open a Windows installer (.exe, .msi)', 'Suggests apps that run on Linux; the App Center’s own apps first.', 'No.', 'No.', 'No.', 'No.'],
        ],
        weakerTitle: 'Where the others are ahead of the App Center',
        weaker: [
          'GNOME Software and KDE Discover update firmware inside the store.',
          'The other stores run on many Linux distributions. The App Center is made for CaramOS (based on Linux Mint 22.3 and Ubuntu 24.04) and does not install snaps.',
        ],
        sourcesTitle: 'Sources (source code, read on 13 and 14 December 2026)',
        sources,
        notChecked: 'A “No” means that project’s source code, at the version named, has no such feature. If something here is wrong, tell us and we will fix it.',
        report: ['Report a mistake on GitHub', issues],
      },
      faq: {
        title: 'App Center questions',
        items: [
          ['Does the App Center cost anything?', 'No. The App Center is open source under the GPL-3.0 and comes with CaramOS. Some apps have a limited free plan and paid plans from their developers, such as Slack, Webex and Dropbox; their pages say what the limits are.'],
          ['Do CaramOS computers already in use get the latest App Center?', 'Yes. They get new versions at the daily update check, with no need to reinstall CaramOS.'],
          ['Does the App Center send anything to a server?', 'Find apps asks the VNLF apps site for its list of apps; installing downloads from Flathub, the Ubuntu archive or the developer. Ask for an app sends only the app’s name and your note. Report this app sends exactly what the dialog shows, with an ID derived from the machine ID for reports only (not the computer’s name), so the answer reaches it. Signed in to a VNLF account, the App Center keeps only a sign-in token, never the password.'],
          ['Can I install a Flathub app that is not in the list?', 'Yes. The “Install on CaramOS” button on apps.vietnamlinuxfamily.net opens the App Center on that app. Without Flatpak on the computer, the App Center sets up Flatpak and Flathub first.'],
          ['Can I write a review inside the App Center?', 'Yes, since version 1.4.2. Sign in with a VNLF account to write a review, reply, or mark one Helpful.'],
        ],
      },
      home: { link: 'See what the App Center can do →' },
    },
  };
}
