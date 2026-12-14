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
// - Every screenshot: VM caram1.5.4 (CaramOS 1.5.4.8 Cinnamon, App Center 1.4.0, Vietnamese), 13/12/2026; the
//   app-center-1-4-2-* ones: caram1.5.4 (CaramOS 1.5.4 first-login + App Center 1.4.2), 14/12/2026.
// - The other stores (comparison table): read from each one's source code at the version named, 13/12/2026. The
//   sources are listed under the table (`compare.sources`). Unsure cells say "chưa rõ" / "not clear".
const shots = '/assets/screenshots';
const anchors = { vendor: 'ban-chinh-hang', search: 'tim-kiem', ask: 'nho-tim', manage: 'quan-ly', light: 'nhe', compare: 'so-sanh', faq: 'hoi-dap' };
const release = 'https://github.com/VN-Linux-Family/CaramOS-app-center/releases/tag/v1.4.2';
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
        image: '/assets/og-app-center-1.4.jpg',
        imageAlt: 'App Center CaramOS 1.4: tìm chat công ty, ra Zalo, Slack, Mattermost.',
      },
      // The name of the page in the menu and the breadcrumb.
      navName: 'App Center',
      anchors,
      // Vietnamese is the source text, written in Vietnamese first; the English below follows it.
      hero: {
        pain: 'Mỗi app một kiểu cài, tra mạng cả buổi',
        title: 'App Center: quản lý app 1 chạm',
        lead: 'Zalo, Chrome, bộ văn phòng, phần mềm học tập, đến cả công cụ lập trình hay trợ lý AI, gõ tên là thấy. Bấm Cài đặt, nhập mật khẩu là xong. Gỡ hay cập nhật cũng chỉ một chạm. Bản mới nhất 1.4.2 ra ngày 14/12/2026.',
        cta: 'Tải CaramOS',
        link: 'Xem bảng so sánh ↓',
        image: [`${shots}/app-center-1-4-tim-khong-dau.webp`, 'App Center, mục Tìm ứng dụng: tìm chat công ty, ra Zalo, Teams for Linux, Slack, Element, Mattermost, Rocket.Chat và Webex, mỗi app ghi nguồn cài.', 1280, 752],
        caption: 'Gõ “chat công ty” là ra các app chat cho công ty. App nào cũng ghi rõ cài từ đâu.',
        facts: [
          ['116 app chọn sẵn', 'văn phòng, học tập, chat, lập trình, trợ lý AI'],
          ['Gần 2.000 app', 'trong kho phần mềm Ubuntu, tìm chung một ô'],
          ['62 MB', 'RAM khi mở rồi để yên, đo trên máy 4 GB'],
          ['Tiếng Việt', 'dịch đủ 881/881 câu chữ trong giao diện'],
        ],
      },
      vendor: {
        title: 'Từ Zalo tới VS Code, bấm một lần là cài',
        lead: 'Mấy việc khó như thêm kho phần mềm, kiểm tra tệp tải về, cài thư viện đi kèm, App Center tự làm hết. Bạn chỉ cần bấm Cài đặt và nhập mật khẩu. App có bản mới thì hiện ở mục Cập nhật.',
        points: [
          'App có ở nhiều nơi (bản của hãng, kho Ubuntu, Flathub) thì trang app liệt kê đủ, nơi nên cài nằm trên cùng và được chọn sẵn, kèm lý do. Đã cài rồi vẫn đổi sang nơi khác được.',
          'Trang app có số sao và các đánh giá từ trang ứng dụng VNLF. Đăng nhập tài khoản VNLF là viết đánh giá, trả lời hay bấm Hữu ích được ngay trong App Center.',
          'App do cộng đồng đóng gói, như Zalo cho Linux, có ghi rõ ai làm, và App Center hỏi lại bạn trước khi cài.',
          'Với app có mã kiểm tra, App Center so tệp tải về với mã đó trước khi cài. Tệp hỏng hay bị tráo thì không cài.',
          'Gỡ app xong, vào mục Dọn dẹp là gỡ nốt được những thứ cài kèm.',
        ],
        listTitle: 'Một số app cài được',
        groups: [
          ['Văn phòng và app quen dùng', 'Google Chrome, Microsoft Edge, Cốc Cốc, WPS Office, CHITUP Office, Zoom, AnyDesk, Ventoy'],
          ['Chat, họp, lưu trữ, công việc', 'Slack, Signal, Element, Mattermost, Rocket.Chat, WeChat, Webex, TeamViewer, Dropbox, MEGA, Seafile, Notion, draw.io, AFFiNE, ClickUp, Vibe'],
          ['Trợ lý AI', 'ChatGPT, Claude Desktop, LM Studio, AnythingLLM, Ollama, Cherry Studio, Chatbox, Open WebUI, Msty Studio, Pinokio, Stability Matrix'],
          ['Lập trình', 'Visual Studio Code, Zed, Grok Build (Cursor), Devin Desktop, Kiro, Antigravity IDE, Android Studio, Sublime Text, Sublime Merge, GitKraken, Warp'],
          ['Lập trình trên dòng lệnh', 'Claude Code, Codex CLI, GitHub Copilot CLI, Antigravity CLI, Devin CLI, Kilo Code CLI, Cline CLI, Goose, Crush, OpenCode'],
          ['Cơ sở dữ liệu', 'DBeaver Community, Beekeeper Studio, pgAdmin 4, MongoDB Compass, HeidiSQL, Navicat Premium Lite, TablePlus'],
          ['Docker, thử API, SSH', 'Docker Engine, Postman, Hoppscotch, Insomnia, Tabby, Termius'],
          ['Chữ ký số, giáo dục', 'Ký số đa năng (FlyGo), VGCA_XeOnline, eXeLearning'],
        ],
        listNote: 'Zalo và OneDrive do cộng đồng đóng gói, App Center có ghi rõ. Danh sách đầy đủ có trong mã nguồn App Center.',
        figures: [
          [`${shots}/app-center-1-4-2-nguon-cai.webp`, 'Trang Visual Studio Code trong App Center 1.4.2, mục Nguồn cài: Kho apt của hãng (đề xuất), bản của hãng, tự cập nhật, khoảng 955 MB; Flathub, chạy tách biệt, không phải bản của hãng, phiên bản 1.150.0, khoảng 289 MB.', 'VS Code có ở hai nơi: kho của Microsoft được đề xuất và chọn sẵn, Flathub ở hàng dưới.', 1080, 736],
          [`${shots}/app-center-1-4-2-danh-gia.webp`, 'Trang Scratch trong App Center 1.4.2, mục Đánh giá: xếp theo Mới nhất hoặc Hữu ích nhất, một đánh giá 5 sao với các nút Hữu ích, Trả lời, Báo cáo.', 'Mục Đánh giá trên trang app. Đăng nhập tài khoản VNLF là viết đánh giá được.', 1080, 736],
        ],
      },
      search: {
        title: 'Không nhớ tên app, gõ việc cần làm cũng ra',
        lead: 'Gõ “chat công ty” ra Zalo, Slack, Mattermost. Gõ “trợ lý AI” ra LM Studio, Claude Desktop, ChatGPT. Gõ “quản lý học sinh” cũng ra, vì bọn mình gắn sẵn cho mỗi app những từ người Việt hay gõ khi tìm.',
        points: [
          'Mỗi lần bạn gõ, App Center tìm cùng lúc ở ba nơi: app chọn sẵn, app trên trang ứng dụng VNLF (lấy từ Flathub) và gần 2.000 app trong kho Ubuntu.',
          'App có sẵn trong CaramOS thì hiện chữ Đã cài, không bắt bạn cài thêm bản Flathub.',
        ],
        image: [`${shots}/app-center-1-4-tro-ly-ai.webp`, 'App Center tìm trợ lý AI: LM Studio, AnythingLLM, Cherry Studio, Chatbox, Zed, Claude Code, Codex CLI, Claude Desktop, ChatGPT, Warp, Crush, Devin CLI, Goose, OpenCode, mỗi app ghi nguồn cài.', 1280, 752],
        caption: 'Gõ “trợ lý AI” là ra các app trợ lý AI.',
      },
      ask: {
        title: 'Thiếu app thì nhờ tìm, app lỗi thì báo',
        lead: 'Tìm không ra thì bấm Nhờ tìm app rồi gõ tên app. Nhóm Vietnam Linux Family sẽ tìm bản chạy được trên CaramOS. Khi có câu trả lời, App Center báo cho bạn lúc đăng nhập, kèm nút Cài đặt nếu app đã có.',
        points: [
          'Mỗi yêu cầu ghi rõ đang ở bước nào: Đang tìm, Đã có, hay Chưa có bản Linux.',
          'Nhờ tìm chỉ gửi tên app và ghi chú bạn gõ. Đăng nhập tài khoản VNLF thì sang máy khác vẫn thấy các yêu cầu của bạn.',
          'Trang của app nào cũng có nút Báo cáo app, dùng khi app không cài được, không mở được, ghi sai thông tin hay bạn nghi có mã độc. Báo lỗi cài đặt thì App Center gửi kèm nhật ký cài của app đó, đã xóa tên máy, tên người dùng, thư mục nhà, địa chỉ mạng và email. Trước khi gửi, bạn xem được từng dòng.',
          'Ở phần Tìm hộ người khác, bạn xem được người khác đang cần app gì và gợi ý cho họ trên trang ứng dụng VNLF.',
        ],
        figures: [
          [`${shots}/app-center-1-4-nho-tim.webp`, 'Mục Nhờ tìm app: ô Tên app đã gõ Lark, ô ghi chú, nút Gửi, và phần Tìm hộ người khác.', 'Nhờ tìm app: gõ tên app, thêm ghi chú nếu muốn, rồi bấm Gửi.', 1280, 560],
          [`${shots}/app-center-1-4-bao-cao.webp`, 'Hộp thoại Báo cáo Visual Studio Code, phần Những gì sẽ gửi đi: app, cách cài, vấn đề, phiên bản App Center, phiên bản CaramOS, ngôn ngữ, ổ đĩa còn trống, nhật ký.', 'Báo cáo app: trước khi bấm Gửi, bạn thấy hết những gì sẽ gửi đi.', 1280, 752],
        ],
      },
      manage: {
        title: 'Quản lý cả máy: khởi động, dọn dẹp, lịch sử, sao lưu',
        lead: 'Thanh bên trái của App Center 1.4 có thêm những mục trước đây phải mở nhiều công cụ khác nhau mới làm được.',
        items: [
          ['Khởi động cùng máy', 'Xem mọi thứ tự chạy khi đăng nhập, chia theo nhóm. App do bạn hay CaramOS thêm vào thì có công tắc bật, tắt. Phần hệ thống cần thì không tắt được, bấm vào để xem nó làm gì.', [`${shots}/app-center-1-4-khoi-dong.webp`, 'Mục Khởi động cùng máy: Flameshot bật, Màn hình Chào mừng tắt, các app chỉ tự mở khi bạn bật trong app, và 21 thành phần hệ thống.', 1280, 752]],
          ['Dọn dẹp', 'Dọn thùng rác, ảnh thu nhỏ, dữ liệu của app Flatpak đã gỡ, nhân Linux cũ, thư viện của app đã gỡ, tệp cài đã tải và runtime Flathub không còn app nào dùng. Gỡ app Flathub cuối cùng thì runtime của nó cũng gỡ theo.', [`${shots}/app-center-1-4-don-dep.webp`, 'Mục Dọn dẹp: Thùng rác, Ảnh thu nhỏ, Thành phần không còn dùng, Tệp cài đặt đã tải về 14 MB với nút Xóa.', 1280, 440]],
          ['Lịch sử', 'Xem lại những gì đã cài, gỡ, cập nhật trong 90 ngày, theo từng ngày. Lỡ tay gỡ app thì bấm Cài lại ngay tại đó.', [`${shots}/app-center-1-4-lich-su.webp`, 'Mục Lịch sử, hôm nay: Klavaro đã gỡ với nút Cài lại, Klavaro đã cài, Sublime Text đã cài, 8 thành phần hệ thống được cập nhật.', 1280, 370]],
          ['Sao lưu ứng dụng', 'Lưu danh sách app vào một tệp nhỏ, hoặc vào tài khoản VNLF. Sang máy mới, mở bản sao lưu là thấy app nào cài được, app nào không và vì sao. Chọn xong, bấm cài một lượt, chỉ nhập mật khẩu một lần. Bật Tự động sao lưu thì tài khoản luôn có danh sách mới nhất.', [`${shots}/app-center-1-4-sao-luu.webp`, 'Mục Sao lưu ứng dụng: Lưu, Mở tệp, Sao lưu vào tài khoản với nút Đăng nhập, bản sao lưu có gì và không có gì.', 1280, 752]],
          ['Đang chạy', 'Xem những gì đang chạy trên máy, cái nào tốn RAM nhất đứng đầu, kể cả phần chạy nền như bộ gõ. Bấm vào một mục để biết nó là gì. Dịch vụ chạy nền thì dừng hay chạy lại được ngay tại đó.', [`${shots}/app-center-1-4-1-dang-chay.webp`, 'Mục Đang chạy, dùng nhiều bộ nhớ nhất ở trên: Màn hình nền Cinnamon 217 MB, App Center 86 MB, Trình quản lý Cập nhật, Tệp, Flameshot, Bộ gõ tiếng Việt, Kết nối SSH, Cập nhật CaramOS.', 1080, 736]],
          ['Bấm đúp tệp cài của Windows', 'Bấm đúp tệp .exe hay .msi, App Center chỉ đọc tên phần mềm trong tệp, không chạy tệp, rồi gợi ý app dùng thay trên Linux. App có sẵn trong App Center xếp đầu, ví dụ mở LineInst.exe là thấy LINE (từ bản 1.4.1). Sau đó là các app được cộng đồng bình chọn trên trang ứng dụng VNLF.', [`${shots}/app-center-1-4-1-exe-line.webp`, 'App Center mở tệp LineInst.exe: Đây là file cài cho Windows, CaramOS không cài được; Dùng trên CaramOS: LINE chạy qua Wine, Telegram, Signal; Bình chọn hoặc gợi ý ứng dụng khác.', 1080, 736]],
        ],
      },
      light: {
        title: 'Nhẹ, cả trên máy 4 GB',
        lead: 'Mở App Center từ menu rồi để yên, nó chỉ dùng 62–63 MB RAM. Bản 1.3 trước đây dùng 150–154 MB. Mở hết các mục và tìm 40 lần, App Center dùng khoảng 180 MB, bản cũ lên tới 366–419 MB.',
        points: [
          'Đo ngày 13/12/2026 trên máy ảo CaramOS Cinnamon 4 GB RAM, 2 CPU, không có card đồ họa, tính theo PSS.',
          'Trên máy từ 8 GB RAM trở xuống hay máy chưa có driver card đồ họa, App Center dùng cách vẽ màn hình nhẹ hơn. Máy mạnh có card đồ họa thì vẽ như thường để cuộn cho mượt.',
          'Bọn mình chưa đo các cửa hàng ứng dụng khác trên cùng máy, nên trang này không so RAM với họ.',
        ],
        link: ['Xem cách đo', ram],
      },
      compare: {
        title: 'So với GNOME Software, Ubuntu App Center, Linux Mint và KDE Discover',
        lead: 'So sánh ngày 13 và 14/12/2026, đọc từ mã nguồn và tài liệu chính thức của từng bên, ở phiên bản ghi trên đầu cột. Ô nào chưa chắc, bọn mình ghi “chưa rõ”.',
        head: ['', 'App Center CaramOS 1.4.2', 'GNOME Software 51.1', 'Ubuntu App Center (snap, 12/2026)', 'Software Manager, Linux Mint 22.3', 'KDE Discover 6.8.4'],
        rows: [
          ['Nguồn trong một lần tìm', 'Kho Ubuntu, Flathub, 73 app lấy thẳng từ hãng. Không có Snap.', 'Gói của bản phân phối, Flatpak, firmware. Snap tắt sẵn, tùy bản phân phối bật.', 'Snap và gói deb, tìm từng loại một, mặc định là Snap. Không có Flatpak.', 'Gói apt và Flatpak.', 'Gói của bản phân phối, Flatpak, Snap, firmware, tiện ích KDE Store, tùy bản phân phối bật.'],
          ['Cài app của chính hãng (kho apt, .deb, AppImage)', 'Có, ngay trong ô tìm, App Center tự thêm kho của hãng và ghi nguồn cài.', 'Mở được tệp .deb, .rpm tải sẵn. Fedora có công tắc bật kho bên thứ ba.', 'Mở được tệp .deb tải sẵn, có cảnh báo.', 'Hiện app từ các kho bạn tự thêm trong Nguồn phần mềm.', 'Mở được tệp .deb, .rpm tải sẵn. Kho apt phải thêm bằng công cụ của bản phân phối.'],
          ['Một app có nhiều bản', 'Hiện mọi nguồn, đề xuất ở trên, đổi nguồn được.', 'Một mục, chọn nguồn ngay trên trang app.', 'Hỏi bạn chọn Snap hay deb.', 'Chọn loại gói trên trang app, có thiết lập cách liệt kê.', 'Một mục, có nút đổi nguồn.'],
          ['Mở tệp .deb và AppImage tải về', 'Trang riêng như trang app, gợi ý bản của hãng trước nếu App Center có; AppImage chạy thử được, không cần cài.', 'Mở tệp .deb, .rpm và gói Flatpak. Không mở AppImage.', 'Mở tệp .deb. Không mở AppImage.', 'Không: cửa hàng chỉ mở tệp .flatpakref. Không mở AppImage.', 'Mở tệp .deb, .rpm và gói Flatpak. Không mở AppImage.'],
          ['Tìm không cần gõ dấu (“tro choi”)', 'Có, cả chữ đ (gõ d).', 'Có với app có dữ liệu AppStream, trừ chữ đ.', 'Gói deb: không. Snap: chưa rõ.', 'Không.', 'Chưa rõ: thư viện AppStream có bỏ dấu, chưa thử trong Discover.'],
          ['Đánh giá, nhận xét', 'Đọc và viết trong App Center (tài khoản VNLF).', 'Có, đọc và viết (ODRS).', 'Bình chọn thích, không thích cho Snap.', 'Có sao và nhận xét; viết nhận xét trên trang của Linux Mint.', 'Có, đọc và viết (ODRS).'],
          ['Cập nhật firmware', 'Không.', 'Có (fwupd).', 'Mở ứng dụng Firmware Updater riêng.', 'Không.', 'Có (fwupd).'],
          ['Nhờ nhóm phát hành tìm app còn thiếu', 'Có: Nhờ tìm app, có câu trả lời và nút Cài đặt.', 'Không.', 'Không.', 'Không.', 'Không.'],
          ['Báo lỗi app', 'Báo cáo app gửi nhóm CaramOS, kèm nhật ký cài đã xóa thông tin riêng.', 'Liên kết tới trang báo lỗi của app.', 'Báo cáo Snap vi phạm bản quyền hay điều khoản, gửi Snap Store.', 'Không.', 'Liên kết tới trang báo lỗi của app.'],
          ['Danh sách đã cài', 'Mọi thứ trên máy, gom thành từng mục, chia hai thẻ: Ứng dụng của bạn và Hệ thống (cả gói Ubuntu không có trong menu, runtime, dịch vụ chạy nền). Mỗi mục ghi nguồn cài, dung lượng, RAM.', 'App có mô tả AppStream, chia App, Web App, App hệ thống, Tiện ích bổ sung. Không hiện font, codec.', 'Snap đã cài (có ô hiện snap hệ thống) và gói deb có dữ liệu AppStream.', 'App bạn cài thêm sau khi cài máy (gói apt, Flatpak). Phần có sẵn từ lúc cài máy không liệt kê.', 'App, tiện ích bổ sung có dữ liệu AppStream và runtime Flatpak. Gói không có dữ liệu AppStream không hiện.'],
          ['Đang chạy', 'Có: những gì đang chạy kèm RAM; dịch vụ chạy nền dừng, chạy lại được ngay trong App Center.', 'Không.', 'Không.', 'Không.', 'Không.'],
          ['Lịch sử cài, gỡ, cập nhật', '90 ngày, có nút Cài lại.', 'Danh sách bản cập nhật đã cài.', 'Không.', 'Không.', 'Không.'],
          ['Dọn dẹp', 'Mục Dọn dẹp: thùng rác, ảnh thu nhỏ, nhân Linux và gói thừa, tệp cài, runtime Flathub thừa.', 'Tự gỡ runtime Flatpak thừa, tối đa mỗi ngày một lần.', 'Không có Flatpak nên không áp dụng.', 'Trình quản lý cập nhật gỡ runtime Flatpak thừa khi bật cập nhật tự động, cửa hàng thì không.', 'Không.'],
          ['App khởi động cùng máy', 'Có: bật tắt app tự mở khi đăng nhập, chia theo vai trò. Phần hệ thống cần thì không tắt được, bấm vào xem nó làm gì.', 'Không.', 'Không.', 'Không.', 'Không.'],
          ['Sao lưu danh sách app, cài lại trên máy khác', 'Có, vào tệp hoặc tài khoản VNLF, có tự động sao lưu.', 'Không.', 'Không.', 'Không có trong cửa hàng; Công cụ sao lưu riêng của Mint lưu danh sách gói apt.', 'Không.'],
          ['Mở tệp cài Windows (.exe, .msi)', 'Gợi ý app chạy trên Linux; app có trong App Center đứng đầu.', 'Không.', 'Không.', 'Không.', 'Không.'],
          ['Giao diện tiếng Việt', '881/881 câu chữ (100%).', '1132/1177 (96%).', '47/306 (khoảng 15%).', '129/129 (100%).', 'Dưới 10%.'],
        ],
        weakerTitle: 'Chỗ các bên khác đang hơn App Center',
        weaker: [
          'GNOME Software và KDE Discover cập nhật firmware ngay trong cửa hàng.',
          'Các cửa hàng kia chạy được trên nhiều bản Linux. App Center làm cho CaramOS (nền Linux Mint 22.3, Ubuntu 24.04) và không cài Snap.',
        ],
        sourcesTitle: 'Nguồn so sánh (mã nguồn, xem ngày 13 và 14/12/2026)',
        sources,
        notChecked: 'Ô “Không” nghĩa là mã nguồn của bên đó, ở phiên bản ghi trên, không có tính năng này. Thấy ô nào sai, bạn báo để bọn mình sửa ngay.',
        report: ['Báo sai sót trên GitHub', issues],
      },
      faq: {
        title: 'Hỏi đáp về App Center',
        items: [
          ['App Center có mất tiền không?', 'Không. App Center là phần mềm mã nguồn mở theo giấy phép GPL-3.0, đi kèm CaramOS. Một số app có gói miễn phí giới hạn và gói trả phí của hãng, như Slack, Webex, Dropbox. Trang của các app đó ghi rõ giới hạn.'],
          ['Máy đang dùng CaramOS có tự lên App Center mới nhất không?', 'Có. Máy tự nhận bản mới trong lần kiểm tra cập nhật hằng ngày, không phải cài lại CaramOS.'],
          ['App Center có gửi gì về máy chủ không?', 'Khi tìm, App Center hỏi trang ứng dụng VNLF để lấy danh sách app. Khi cài, app tải về từ Flathub, kho Ubuntu hay kho của hãng. Nhờ tìm app chỉ gửi tên app và ghi chú bạn gõ. Báo cáo app gửi đúng những gì bạn thấy trong hộp thoại, kèm một mã riêng cho việc báo cáo (lấy từ mã máy, không phải tên máy) để câu trả lời gửi về đúng máy. Đăng nhập tài khoản VNLF thì App Center chỉ giữ mã đăng nhập, không giữ mật khẩu.'],
          ['App có trên Flathub mà không có trong danh sách thì cài được không?', 'Được. Nút “Cài trên CaramOS” trên trang apps.vietnamlinuxfamily.net mở thẳng App Center ở đúng app đó. Máy chưa có Flatpak thì App Center cài Flatpak và kho Flathub trước.'],
          ['Viết đánh giá ngay trong App Center được không?', 'Chưa được. App Center hiện điểm trung bình từ trang ứng dụng VNLF, với app lấy từ trang đó. Muốn chấm điểm, bạn đăng nhập và viết đánh giá trên trang apps.vietnamlinuxfamily.net. App lỗi thì bấm Báo cáo app, nhóm CaramOS đọc từng báo cáo.'],
        ],
      },
      home: { link: 'Xem App Center làm được gì →' },
    },
    en: {
      seo: {
        title: 'CaramOS App Center: manage apps in one click',
        description: 'Zalo, Chrome, office suites, learning apps, coding tools: find, install, remove and update them in one click in the CaramOS App Center. Missing an app? Ask for it.',
        image: '/assets/og-app-center-1.4-en.jpg',
        imageAlt: 'CaramOS App Center 1.4: searching for company chat finds Zalo, Slack and Mattermost.',
      },
      navName: 'App Center',
      anchors: { vendor: 'from-developers', search: 'search', ask: 'ask-for-an-app', manage: 'manage', light: 'light', compare: 'compare', faq: 'faq' },
      hero: {
        pain: 'Every app installs a different way',
        title: 'App Center: manage apps in one click',
        lead: 'Zalo, Chrome, office suites, learning apps, even coding tools and AI assistants are all in one search box. Click Install, type your password and you are done. Removing or updating is one click too. The latest version, 1.4.2, came out on 14 December 2026.',
        cta: 'Download CaramOS',
        link: 'See the comparison ↓',
        image: [`${shots}/app-center-1-4-tim-khong-dau.webp`, 'App Center, Find apps: searching for company chat finds Zalo, Teams for Linux, Slack, Element, Mattermost, Rocket.Chat and Webex, each with its source.', 1280, 752],
        caption: 'Searching “chat công ty” (company chat) finds chat apps for work. Every app says where it installs from.',
        facts: [
          ['116 picked apps', 'office, learning, chat, coding, AI assistants'],
          ['Nearly 2,000 apps', 'from the Ubuntu archive, in the same search'],
          ['62 MB', 'of RAM when open and idle, on a 4 GB computer'],
          ['Vietnamese', 'throughout, 881 of 881 strings'],
        ],
      },
      vendor: {
        title: 'From Zalo to VS Code, one click to install',
        lead: 'The App Center does the hard part: adding software repositories, checking downloads, installing the libraries an app needs. You click Install and type your password. New versions show under Updates.',
        points: [
          'An app found in several places (the developer, the Ubuntu archive, Flathub) lists them all on its page, the recommended one on top and preselected, with the reason. An installed app can switch to another place.',
          'App pages show the stars and reviews from the VNLF apps site. Signed in with a VNLF account, you can write a review, reply or mark one Helpful from the App Center.',
          'A community build, such as Zalo for Linux, says who packages it, and the App Center asks before installing it.',
          'When an app comes with a checksum, the download is checked against it before installing, and a broken or swapped file is not installed.',
          'After you remove an app, Cleanup can remove what came with it too.',
        ],
        listTitle: 'Some of the apps you can install',
        groups: [
          ['Office and everyday', 'Google Chrome, Microsoft Edge, Cốc Cốc, WPS Office, CHITUP Office, Zoom, AnyDesk, Ventoy'],
          ['Chat, meetings, files, work', 'Slack, Signal, Element, Mattermost, Rocket.Chat, WeChat, Webex, TeamViewer, Dropbox, MEGA, Seafile, Notion, draw.io, AFFiNE, ClickUp, Vibe'],
          ['AI assistants', 'ChatGPT, Claude Desktop, LM Studio, AnythingLLM, Ollama, Cherry Studio, Chatbox, Open WebUI, Msty Studio, Pinokio, Stability Matrix'],
          ['Coding', 'Visual Studio Code, Zed, Grok Build (Cursor), Devin Desktop, Kiro, Antigravity IDE, Android Studio, Sublime Text, Sublime Merge, GitKraken, Warp'],
          ['Coding in the terminal', 'Claude Code, Codex CLI, GitHub Copilot CLI, Antigravity CLI, Devin CLI, Kilo Code CLI, Cline CLI, Goose, Crush, OpenCode'],
          ['Databases', 'DBeaver Community, Beekeeper Studio, pgAdmin 4, MongoDB Compass, HeidiSQL, Navicat Premium Lite, TablePlus'],
          ['Docker, API testing, SSH', 'Docker Engine, Postman, Hoppscotch, Insomnia, Tabby, Termius'],
          ['Digital signatures, teaching', 'Ký số đa năng (FlyGo), VGCA_XeOnline, eXeLearning'],
        ],
        listNote: 'Zalo and OneDrive are community builds, and the App Center says so. The full list is in the App Center’s source code.',
        figures: [
          [`${shots}/app-center-1-4-2-nguon-cai.webp`, 'The Visual Studio Code page in App Center 1.4.2 (Vietnamese), Install source: the developer’s apt repository (recommended), the developer’s build, updates itself, about 955 MB; Flathub, sandboxed, not the developer’s build, version 1.150.0, about 289 MB.', 'VS Code comes from two places: Microsoft’s repository is recommended and preselected, Flathub is below.', 1080, 736],
          [`${shots}/app-center-1-4-2-danh-gia.webp`, 'The Scratch page in App Center 1.4.2 (Vietnamese), Reviews: sorted by Newest or Most helpful, one 5-star review with Helpful, Reply and Report buttons.', 'Reviews on an app page. Sign in with a VNLF account to write one.', 1080, 736],
        ],
      },
      search: {
        title: 'Forgot the app’s name? Type the job',
        lead: '“Chat công ty” (company chat) finds Zalo, Slack and Mattermost. “Trợ lý AI” (AI assistant) finds LM Studio, Claude Desktop and ChatGPT. “Quản lý học sinh” (managing students) works too, because each app carries the words Vietnamese users type when they look for it.',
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
          'Help others find: see what other CaramOS users are looking for, and suggest an app on the VNLF apps site.',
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
          ['Sources in one search', 'Ubuntu archive, Flathub, 73 apps straight from their developers. No Snap.', 'Distribution packages, Flatpak, firmware. Snap off by default; distributions may turn it on.', 'Snap and deb packages, one kind at a time, Snap first. No Flatpak.', 'Apt packages and Flatpak.', 'Distribution packages, Flatpak, Snap, firmware, KDE Store add-ons, as the distribution enables them.'],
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
          ['Vietnamese interface', '881 of 881 strings (100%).', '1132 of 1177 (96%).', '47 of 306 (about 15%).', '129 of 129 (100%).', 'Under 10%.'],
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
          ['Can I write a review inside the App Center?', 'Not yet. The App Center shows the average rating from the VNLF apps site, for apps from that site; to rate an app, sign in and write a review on apps.vietnamlinuxfamily.net. When an app breaks, use Report this app; the CaramOS team reads every report.'],
        ],
      },
      home: { link: 'See what the App Center can do →' },
    },
  };
}
