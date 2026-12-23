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
// - The pictures of the English page (public/assets/shots/en/ac-*): the same, with the English interface.
// - The other stores (comparison table): read from each one's source code at the version named, 13/12/2026. The
//   sources are listed under the table (`compare.sources`). Unsure cells say "chưa rõ" / "not clear".
const shots = '/assets/screenshots';
// CaramOS 1.6.0 windows on its wallpaper, all the same size (public/assets/shots, each with an -800w copy for phones).
const shot = (name, alt) => [`/assets/shots/${name}.webp`, alt, 1600, 1000];
const anchorsEn = { vendor: 'from-developers', search: 'search', ask: 'ask-for-an-app', manage: 'manage', light: 'light', compare: 'compare', faq: 'faq' };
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
      anchors: anchorsEn,
      hero: {
        title: 'App Center',
        lead: 'Find, install, update and remove apps in one click: Chrome, VS Code, Telegram, office suites, learning apps…',
        cta: 'Download CaramOS',
        link: ['Compared with other stores ↓', `#${anchorsEn.compare}`],
        image: shot('en/app-center', 'The App Center: a search for music apps, each with an Install button, and the installed apps with a Remove item'),
      },
      sections: [
        { id: 'suggestions', title: 'Suggestions', lead: 'Pick by group: office, chat, learning, everyday tools. Then install them all in one go.', image: shot('en/ac-suggestions', 'The App Center’s Suggestions page: Pick the apps you need, with groups for office suites, browsers, chat, tools, music and education') },
        { id: anchorsEn.search, title: 'Find apps', lead: 'Type a name, or what you want to do, such as “team chat” or “AI assistant”.', image: shot('en/ac-search', 'Searching the App Center for team chat finds Zalo, Teams for Linux, Slack, Element and Mattermost, each with its source') },
        { id: anchorsEn.vendor, title: 'Where to install from', lead: 'Every app says where it comes from. With more than one source, the App Center picks the one it recommends.', image: shot('en/ac-source', 'The Visual Studio Code page: the developer’s apt repository is recommended and selected, Flathub is listed below it') },
        { id: anchorsEn.manage, title: 'History', lead: 'See what was installed, removed and updated in the last 90 days. Removed something by mistake? Click Install again.', image: shot('en/ac-history', 'The History page: Inkscape and GIMP installed today, Audacity removed with an Install again button') },
        { id: 'startup', title: 'Startup apps', lead: 'Turn off what you do not need when you log in. Cleanup, next to it, wins back disk space.', image: shot('en/ac-startup', 'The Startup apps page with a switch for each app: CopyQ on, Flameshot and the Welcome Screen off') },
        { id: 'backup', title: 'Back up apps', lead: 'Save your list of apps to a file or your VNLF account, and install them all again on a new computer.', image: shot('en/ac-backup', 'The Back up apps page: save to a file, install from a backup, or sign in to back up to your account') },
        { id: anchorsEn.ask, title: 'Ask for an app', lead: 'Missing an app? Send its name. The Vietnam Linux Family looks for it and answers in the App Center.', image: shot('en/ac-ask', 'The Ask for an app page: Autodesk Fusion typed as the name, a note, and the Send button') },
        { id: 'windows-installers', title: 'Windows installers', lead: 'Double-click an .exe or .msi file and the App Center suggests apps that do the same job on CaramOS.', image: shot('en/ac-windows-file', 'The App Center opening Photoshop_Set-Up.exe and suggesting GIMP, Krita, Pinta, MyPaint and Photoflare') },
      ],
      apps: {
        id: 'apps',
        title: 'What you can install',
        lead: '117 picked apps, plus everything on Flathub and in the Ubuntu archive.',
        groups: [
          ['Office', 'ONLYOFFICE, WPS Office, LibreOffice, CHITUP Office'],
          ['Browsers', 'Chrome, Edge, Brave, Firefox, Cốc Cốc'],
          ['Chat, meetings', 'Telegram, Discord, Signal, Slack, Zoom, Teams, LINE, Zalo'],
          ['Learning', 'GCompris, GeoGebra, Scratch, Tux Paint, Klavaro'],
          ['Pictures, music, film', 'GIMP, Inkscape, Kdenlive, OBS Studio, VLC, Spotify'],
          ['AI assistants', 'ChatGPT, Claude Desktop, LM Studio, AnythingLLM'],
          ['Coding', 'VS Code, Zed, Android Studio, Docker, Postman, DBeaver'],
        ],
        note: 'Zalo, Teams and OneDrive are community builds; LINE runs through Wine.',
      },
      // The same comparison as the Vietnamese page, from the same sources.
      compare: {
        title: 'Compared with other app stores',
        lead: 'Read from each project’s source code on 13 and 14 December 2026.',
        head: ['', 'CaramOS App Center 1.4', 'GNOME Software 51.1', 'Ubuntu App Center, 12/2026', 'Linux Mint 22.3', 'KDE Discover 6.8.4'],
        rows: [
          ['Where apps come from', 'Ubuntu archive, Flathub, 74 apps straight from their developers', 'The distribution’s packages, Flatpak', 'Snap, deb packages', 'Apt packages, Flatpak', 'The distribution’s packages, Flatpak'],
          ['Snap apps', 'No', 'Depends on the distribution', 'Yes', 'No', 'Depends on the distribution'],
          ['Opens a downloaded .deb file', 'Yes', 'Yes', 'Yes', 'No', 'Yes'],
          ['Opens a downloaded AppImage', 'Yes', 'No', 'No', 'No', 'No'],
          ['Suggests apps for an .exe file', 'Yes', 'No', 'No', 'No', 'No'],
          ['Ask for a missing app', 'Yes', 'No', 'No', 'No', 'No'],
          ['Reviews', 'Read and write', 'Read and write', 'Thumbs up or down', 'Read; written on the website', 'Read and write'],
          ['History of installs and removals', '90 days, with Install again', 'Updates only', 'No', 'No', 'No'],
          ['Startup apps on and off', 'Yes', 'No', 'No', 'No', 'No'],
          ['Cleanup', 'Yes', 'Unused Flatpak runtimes', 'No', 'In Update Manager', 'No'],
          ['Back up the list of apps', 'Yes', 'No', 'No', 'With a separate tool', 'No'],
          ['Firmware updates', 'No', 'Yes', 'With a separate app', 'No', 'Yes'],
          ['Works on other distributions', 'No, made for CaramOS', 'Yes', 'Yes', 'Linux Mint', 'Yes'],
        ],
        sourcesTitle: 'The source code we read',
        sources,
        notChecked: 'If a cell is wrong, tell us and we will fix it.',
        report: ['Report it on GitHub', issues],
      },
      faq: {
        title: 'Common questions',
        items: [
          ['Does the App Center cost anything?', 'No. It comes with CaramOS, free and open source. Some apps, such as Slack and Dropbox, have paid plans from their developers.'],
          ['Does the App Center update itself?', 'Yes. The computer checks once a day and installs a new version by itself.'],
          ['Is it heavy?', 'No. Open and idle, it uses about 70 MB of RAM, measured with version 1.4.4 on a virtual machine with 4 GB.'],
          ['Where do I write a review?', 'On the app’s own page, once you have installed the app and signed in to a VNLF account.'],
          ['An app is broken. Where do I report it?', 'Click Report this app on the app’s page. You see everything that will be sent before you send it.'],
          ['What does the App Center send to a server?', 'It gets its list from the VNLF apps site when you search, and sometimes sends your search words to find more. Ask for an app sends the name and note you type; anyone can see the name, so they can help. Report this app sends what the window shows, with an ID so the answer reaches your computer.'],
          ['Can I install a Flathub app that is not in the list?', 'Yes. Open the app on apps.vietnamlinuxfamily.net and click Install on CaramOS.'],
        ],
        // The question about memory keeps the address of the section it replaced.
        ids: [undefined, undefined, anchorsEn.light],
      },
      home: { link: 'See what the App Center can do →' },
    },
  };
}
