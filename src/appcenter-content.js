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
//   Windows .exe/.msi files: README and the 1.4.0 release notes; vi.po 760/760 strings translated.
// - Memory: CaramOS-app-center#89, VM 4 GB / 2 CPU, Cinnamon, cairo, PSS: idle after opening from the menu
//   150–154 → 62–63 MB; after every section and 40 searches 366–419 → 180 MB. CaramOS-app-center#99: cairo and no
//   OpenGL up to 8.5 GiB or without a graphics driver. The other stores were not measured, so no memory comparison.
// - Every screenshot: VM caram1.5.4 (CaramOS 1.5.4.8 Cinnamon, App Center 1.4.0, Vietnamese), 13/12/2026.
// - The other stores (comparison table): read from each one's source code at the version named, 13/12/2026. The
//   sources are listed under the table (`compare.sources`). Unsure cells say "chưa rõ" / "not clear".
const shots = '/assets/screenshots';
const anchors = { vendor: 'ban-chinh-hang', search: 'tim-kiem', ask: 'nho-tim', manage: 'quan-ly', light: 'nhe', compare: 'so-sanh', faq: 'hoi-dap' };
const release = 'https://github.com/VN-Linux-Family/CaramOS-app-center/releases/tag/v1.4.1';
const repo = 'https://github.com/VN-Linux-Family/CaramOS-app-center';
const ram = 'https://github.com/VN-Linux-Family/CaramOS-app-center/pull/89';

// The sources of the comparison, the same in both languages: [store, version and date, [[label, url], …]].
const sources = [
  ['GNOME Software', '51.1 (22/10/2026); Ubuntu 24.04 ships 46.0', [
    ['meson_options.txt', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/meson_options.txt'],
    ['gs-details-page.ui', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/src/gs-details-page.ui'],
    ['gs-plugin-flatpak.c', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/plugins/flatpak/gs-plugin-flatpak.c'],
    ['gs-installed-updates-dialog.ui', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/src/gs-installed-updates-dialog.ui'],
    ['gs-installed-page.ui', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/src/gs-installed-page.ui'],
    ['gs-installed-page.c', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/src/gs-installed-page.c'],
    ['po/vi.po', 'https://gitlab.gnome.org/GNOME/gnome-software/-/blob/51.1/po/vi.po'],
  ]],
  ['Ubuntu App Center', 'snap snap-store 2/stable, build 02/12/2026 (commit bbc2ed78)', [
    ['search_provider.dart', 'https://github.com/ubuntu/app-center/blob/bbc2ed78/packages/app_center/lib/search/search_provider.dart'],
    ['app_en.arb', 'https://github.com/ubuntu/app-center/blob/bbc2ed78/packages/app_center/lib/src/l10n/app_en.arb'],
    ['app_vi.arb', 'https://github.com/ubuntu/app-center/blob/bbc2ed78/packages/app_center/lib/src/l10n/app_vi.arb'],
    ['manage_page.dart', 'https://github.com/ubuntu/app-center/blob/bbc2ed78/packages/app_center/lib/manage/manage_page.dart'],
    ['local_deb_providers.dart', 'https://github.com/ubuntu/app-center/blob/bbc2ed78/packages/app_center/lib/manage/local_deb_providers.dart'],
    ['addons_page.dart', 'https://github.com/ubuntu/app-center/blob/bbc2ed78/packages/app_center/lib/addons/addons_page.dart'],
  ]],
  ['Linux Mint Software Manager (mintinstall)', '8.4.0, Linux Mint 22.3', [
    ['mintinstall.py', 'https://github.com/linuxmint/mintinstall/blob/445fde2/usr/lib/linuxmint/mintinstall/mintinstall.py'],
    ['prefs.py', 'https://github.com/linuxmint/mintinstall/blob/445fde2/usr/lib/linuxmint/mintinstall/prefs.py'],
    ['mintcommon installer/cache.py', 'https://github.com/linuxmint/mint-common/blob/e12b768/usr/lib/python3/dist-packages/mintcommon/installer/cache.py'],
    ['mintupdate', 'https://github.com/linuxmint/mintupdate'],
    ['mintbackup', 'https://github.com/linuxmint/mintbackup'],
    ['Launchpad vi', 'https://translations.launchpad.net/linuxmint/latest/+pots/mintinstall'],
  ]],
  ['KDE Discover', '6.8.4 (01/12/2026)', [
    ['backends/CMakeLists.txt', 'https://invent.kde.org/plasma/discover/-/blob/v6.8.4/libdiscover/backends/CMakeLists.txt'],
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
        title: 'App Center CaramOS 1.4: cài ứng dụng Linux từ một chỗ',
        description: 'App Center của CaramOS tìm chung kho Ubuntu, Flathub và 73 ứng dụng lấy thẳng từ hãng như VS Code, Chrome, Claude Code. Gõ không dấu vẫn ra, thiếu app thì nhờ tìm.',
        image: '/assets/og-app-center-1.4.jpg',
        imageAlt: 'App Center CaramOS 1.4: gõ “chat cong ty” không dấu, ra Zalo, Slack, Mattermost, mỗi app ghi nguồn cài.',
      },
      // The name of the page in the menu and the breadcrumb.
      navName: 'App Center',
      anchors,
      // Vietnamese is the source text, written in Vietnamese first; the English below follows it.
      hero: {
        pain: 'Mỗi app một kiểu cài, tra mạng cả buổi',
        title: 'App Center: tìm một chỗ, cài bản của hãng',
        lead: 'Một ô tìm cho kho Ubuntu, Flathub và app lấy thẳng từ hãng. Gõ “chat cong ty”, không cần dấu, là ra Zalo, Slack, Mattermost. Bấm Cài đặt, nhập mật khẩu là xong, kể cả VS Code từ kho của Microsoft hay Claude Code từ kho của Anthropic. Bản mới nhất 1.4.1 ra ngày 14/12/2026.',
        cta: 'Tải CaramOS',
        link: 'Xem bảng so sánh ↓',
        image: [`${shots}/app-center-1-4-tim-khong-dau.webp`, 'App Center, mục Tìm ứng dụng: gõ chat cong ty không dấu, ra Zalo, Teams for Linux, Slack, Element, Mattermost, Rocket.Chat và Webex, mỗi app ghi nguồn cài.', 1280, 752],
        caption: 'Gõ “chat cong ty” không dấu. Mỗi app ghi nguồn cài: kho apt của hãng, tệp .deb của hãng, Flathub, hay bản cộng đồng như Zalo.',
        facts: [
          ['73 app', 'lấy thẳng từ kho, tệp hay trang phát hành của hãng'],
          ['Gần 2.000 app', 'của kho phần mềm Ubuntu, tìm chung một ô'],
          ['62 MB', 'RAM khi mở rồi để yên, đo trên máy 4 GB'],
          ['Tiếng Việt', 'trọn giao diện, 760/760 câu chữ'],
        ],
      },
      vendor: {
        title: 'Cài thẳng bản của hãng, nguồn ghi rõ trên từng ứng dụng',
        lead: 'VS Code về từ kho phần mềm của Microsoft, Chrome từ tệp .deb của Google, Claude Code từ kho của Anthropic. App nào có kho riêng thì App Center tự thêm kho, kiểm chìa ký của hãng rồi mới cài. Hãng ra bản mới thì bản đó hiện ở mục Cập nhật như mọi app khác.',
        points: [
          'Hãng có gói tốt thì App Center cài gói của hãng và ẩn bản Flathub của app đó, bạn khỏi phân vân chọn bản nào.',
          'Bản cộng đồng, như Zalo cho Linux, ghi rõ ai đóng gói, và App Center hỏi bạn trước khi cài.',
          'Tệp tải về được so với mã SHA-256 hoặc SHA-512 hãng công bố, ở những app hãng có công bố mã này.',
          'Gỡ app thì thư viện cài kèm cho app đó được đánh dấu, mục Dọn dẹp gỡ nốt được.',
        ],
        listTitle: 'Có gì trong 73 app lấy thẳng từ hãng',
        groups: [
          ['Trợ lý AI', 'ChatGPT, Claude Desktop, LM Studio, AnythingLLM, Ollama, Cherry Studio, Chatbox, Open WebUI, Msty Studio, Pinokio, Stability Matrix'],
          ['Lập trình', 'Visual Studio Code, Zed, Grok Build (Cursor), Devin Desktop, Kiro, Antigravity IDE, Android Studio, Sublime Text, Sublime Merge, GitKraken, Warp'],
          ['Lập trình trong cửa sổ dòng lệnh', 'Claude Code, Codex CLI, GitHub Copilot CLI, Antigravity CLI, Devin CLI, Kilo Code CLI, Cline CLI, Goose, Crush, OpenCode'],
          ['Cơ sở dữ liệu', 'DBeaver Community, Beekeeper Studio, pgAdmin 4, MongoDB Compass, HeidiSQL, Navicat Premium Lite, TablePlus'],
          ['Docker, thử API, SSH', 'Docker Engine, Postman, Hoppscotch, Insomnia, Tabby, Termius'],
          ['Chat, họp, lưu trữ, công việc', 'Slack, Signal, Element, Mattermost, Rocket.Chat, WeChat, Webex, TeamViewer, Dropbox, MEGA, Seafile, Notion, draw.io, AFFiNE, ClickUp, Vibe'],
          ['Văn phòng và quen thuộc', 'Google Chrome, Microsoft Edge, Cốc Cốc, WPS Office, CHITUP Office, Zoom, AnyDesk, Ventoy'],
          ['Chữ ký số, giáo dục', 'Ký số đa năng (FlyGo), VGCA_XeOnline, eXeLearning'],
        ],
        listNote: 'Zalo và OneDrive là bản cộng đồng đóng gói, App Center ghi rõ như vậy. Danh sách đầy đủ nằm trong mã nguồn App Center.',
        figures: [
          [`${shots}/app-center-1-4-vscode.webp`, 'Trang Visual Studio Code trong App Center: nguồn cài là kho apt của hãng, khoảng 955 MB; điểm mạnh và điều cần biết.', 'Trang của VS Code: bản chính hãng từ kho của Microsoft, và điều cần biết trước khi cài.', 1280, 600],
          [`${shots}/app-center-1-4-dang-cai.webp`, 'App Center đang cài Sublime Text từ kho apt của hãng, thanh tiến trình ở 47%.', 'Đang cài Sublime Text từ kho của hãng. Thanh bên trái cho biết App Center đang làm gì.', 1280, 752],
        ],
      },
      search: {
        title: 'Không dấu, hay chỉ gõ việc cần làm, vẫn ra đúng ứng dụng',
        lead: 'Ô tìm bỏ qua dấu, cả chữ đ: gõ “tro ly ai” là ra LM Studio, Claude Desktop, ChatGPT. Gõ việc cần làm như “chat công ty” hay “quản lý học sinh” cũng ra, vì mỗi app có kèm những chữ người Việt hay gõ khi tìm nó.',
        points: [
          'Một lần tìm xem cả ba nơi: app App Center chọn sẵn, app trên trang ứng dụng VNLF (từ Flathub), và gần 2.000 app trong kho phần mềm Ubuntu.',
          'App có sẵn trong CaramOS ghi Đã cài, không mời bạn cài thêm một bản Flathub nữa.',
          'Chữ ngắn chỉ khớp đầu từ, nên gõ “ai” không kéo theo mọi app có chữ “mail”.',
        ],
        image: [`${shots}/app-center-1-4-tro-ly-ai.webp`, 'App Center tìm tro ly ai không dấu: LM Studio, AnythingLLM, Cherry Studio, Chatbox, Zed, Claude Code, Codex CLI, Claude Desktop, ChatGPT, Warp, Crush, Devin CLI, Goose, OpenCode, mỗi app ghi nguồn cài.', 1280, 752],
        caption: 'Gõ “tro ly ai”: các trợ lý AI, app nào cũng ghi nguồn cài.',
      },
      ask: {
        title: 'Thiếu ứng dụng cứ nhờ tìm, gặp lỗi bấm Báo cáo app',
        lead: 'Tìm không ra thì bấm Nhờ tìm app và gõ tên app. Nhóm Vietnam Linux Family tìm bản chạy được trên CaramOS. Có câu trả lời là App Center báo cho bạn lúc đăng nhập; app đã có thì kèm luôn nút Cài đặt.',
        points: [
          'Mỗi yêu cầu ghi rõ đang ở bước nào: Đang tìm, Đã có, hay Chưa có bản Linux.',
          'Nhờ tìm chỉ gửi tên app và ghi chú bạn gõ. Đăng nhập tài khoản VNLF thì yêu cầu đi theo tài khoản, máy khác cũng thấy.',
          'Trang mỗi app có nút Báo cáo app: không cài được, không mở được, thông tin sai, nghi có mã độc. Báo lỗi cài đặt thì App Center gửi kèm nhật ký cài của đúng app đó, đã xóa tên máy, tên người dùng, thư mục nhà, địa chỉ mạng và email. Bạn xem trước từng dòng sẽ gửi.',
          'Tìm hộ người khác: xem người dùng CaramOS khác đang cần app gì, rồi gợi ý cho họ trên trang ứng dụng VNLF.',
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
          ['Khởi động cùng máy', 'Mọi thứ tự chạy khi đăng nhập, chia theo vai trò. App bạn hay CaramOS thêm vào có công tắc bật tắt. Phần hệ thống cần thì không có công tắc; bấm vào để xem phần đó làm gì.', [`${shots}/app-center-1-4-khoi-dong.webp`, 'Mục Khởi động cùng máy: Flameshot bật, Màn hình Chào mừng tắt, các app chỉ tự mở khi bạn bật trong app, và 21 thành phần hệ thống.', 1280, 752]],
          ['Dọn dẹp', 'Thùng rác, ảnh thu nhỏ, dữ liệu của app Flatpak đã gỡ, nhân Linux cũ, thư viện của app đã gỡ, tệp cài đã tải, và runtime Flathub không app nào cần. Gỡ app Flathub cuối cùng thì runtime của app đó đi theo.', [`${shots}/app-center-1-4-don-dep.webp`, 'Mục Dọn dẹp: Thùng rác, Ảnh thu nhỏ, Thành phần không còn dùng, Tệp cài đặt đã tải về 14 MB với nút Xóa.', 1280, 440]],
          ['Lịch sử', 'Những gì đã cài, gỡ và cập nhật trong 90 ngày, theo từng ngày. App đã gỡ có nút Cài lại ngay tại đó.', [`${shots}/app-center-1-4-lich-su.webp`, 'Mục Lịch sử, hôm nay: Klavaro đã gỡ với nút Cài lại, Klavaro đã cài, Sublime Text đã cài, 8 thành phần hệ thống được cập nhật.', 1280, 370]],
          ['Sao lưu ứng dụng', 'Lưu danh sách app vào một tệp nhỏ, hoặc vào tài khoản VNLF. Sang máy mới, mở bản sao lưu là thấy app nào sẽ cài, app nào không cài được và vì sao; chọn xong thì cài một lượt, nhập mật khẩu một lần. Bật tự động sao lưu thì tài khoản luôn giữ danh sách mới nhất của máy.', [`${shots}/app-center-1-4-sao-luu.webp`, 'Mục Sao lưu ứng dụng: Lưu, Mở tệp, Sao lưu vào tài khoản với nút Đăng nhập, bản sao lưu có gì và không có gì.', 1280, 752]],
          ['Đang chạy', 'Những gì đang chạy trên máy, xếp theo RAM, kể cả phần chạy nền như bộ gõ hay dịch vụ. Bấm vào một mục để xem nó là gì; dịch vụ chạy nền dừng hay chạy lại được ngay tại đó.', [`${shots}/app-center-1-4-1-dang-chay.webp`, 'Mục Đang chạy, dùng nhiều bộ nhớ nhất ở trên: Màn hình nền Cinnamon 217 MB, App Center 86 MB, Trình quản lý Cập nhật, Tệp, Flameshot, Bộ gõ tiếng Việt, Kết nối SSH, Cập nhật CaramOS.', 1080, 736]],
          ['Bấm đúp tệp cài của Windows', 'Mở tệp .exe hay .msi, App Center đọc tên phần mềm ghi trong tệp, không chạy gì cả, rồi gợi ý app chạy được trên Linux. App có sẵn trong App Center đứng đầu: mở LineInst.exe là thấy LINE (từ bản 1.4.1), sau đó tới các app cộng đồng bình chọn trên trang ứng dụng VNLF.', [`${shots}/app-center-1-4-1-exe-line.webp`, 'App Center mở tệp LineInst.exe: Đây là file cài cho Windows, CaramOS không cài được; Dùng trên CaramOS: LINE chạy qua Wine, Telegram, Signal; Bình chọn hoặc gợi ý ứng dụng khác.', 1080, 736]],
        ],
      },
      light: {
        title: 'Nhẹ, cả trên máy 4 GB',
        lead: 'Mở App Center từ menu rồi để yên, App Center dùng 62–63 MB RAM; bản 1.3 dùng 150–154 MB. Đi hết các mục và tìm 40 lần thì còn 180 MB, bản cũ lên tới 366–419 MB.',
        points: [
          'Đo ngày 13/12/2026 trên máy ảo CaramOS Cinnamon 4 GB RAM, 2 CPU, không có card đồ họa, tính theo PSS.',
          'Máy từ 8 GB RAM trở xuống, hay máy không có driver card đồ họa, App Center vẽ bằng cairo và không nạp OpenGL. Máy mạnh hơn có card thì để GTK tự chọn, cuộn cho mượt.',
          'Bọn mình chưa đo các cửa hàng ứng dụng khác trên cùng máy, nên trang này không so RAM với họ.',
        ],
        link: ['Xem cách đo', ram],
      },
      compare: {
        title: 'So với GNOME Software, Ubuntu App Center, Linux Mint và KDE Discover',
        lead: 'So sánh ngày 13 và 14/12/2026, đọc từ mã nguồn và tài liệu chính thức của từng bên, ở phiên bản ghi trên đầu cột. Ô nào chưa chắc, bọn mình ghi “chưa rõ”.',
        head: ['', 'App Center CaramOS 1.4.1', 'GNOME Software 51.1', 'Ubuntu App Center (snap, 12/2026)', 'Software Manager, Linux Mint 22.3', 'KDE Discover 6.8.4'],
        rows: [
          ['Nguồn trong một lần tìm', 'Kho Ubuntu, Flathub, 73 app lấy thẳng từ hãng. Không có Snap.', 'Gói của bản phân phối, Flatpak, firmware. Snap tắt sẵn, tùy bản phân phối bật.', 'Snap và gói deb, tìm từng loại một, mặc định là Snap. Không có Flatpak.', 'Gói apt và Flatpak.', 'Gói của bản phân phối, Flatpak, Snap, firmware, tiện ích KDE Store, tùy bản phân phối bật.'],
          ['Cài app của chính hãng (kho apt, .deb, AppImage)', 'Có, ngay trong ô tìm, App Center tự thêm kho của hãng và ghi nguồn cài.', 'Mở được tệp .deb, .rpm tải sẵn. Fedora có công tắc bật kho bên thứ ba.', 'Mở được tệp .deb tải sẵn, có cảnh báo.', 'Hiện app từ các kho bạn tự thêm trong Nguồn phần mềm.', 'Mở được tệp .deb, .rpm tải sẵn. Kho apt phải thêm bằng công cụ của bản phân phối.'],
          ['Một app có nhiều bản', 'Chọn sẵn bản của hãng, ẩn bản Flathub. Không cho chọn bản khác.', 'Một mục, chọn nguồn ngay trên trang app.', 'Hỏi bạn chọn Snap hay deb.', 'Chọn loại gói trên trang app, có thiết lập cách liệt kê.', 'Một mục, có nút đổi nguồn.'],
          ['Gõ không dấu (“tro choi”)', 'Có, cả chữ đ (gõ d).', 'Có với app có dữ liệu AppStream, trừ chữ đ.', 'Gói deb: không. Snap: chưa rõ.', 'Không.', 'Chưa rõ: thư viện AppStream có bỏ dấu, chưa thử trong Discover.'],
          ['Đánh giá, nhận xét', 'Hiện điểm trung bình từ trang ứng dụng VNLF, với app lấy từ trang đó.', 'Có, đọc và viết (ODRS).', 'Bình chọn thích, không thích cho Snap.', 'Có sao và nhận xét; viết nhận xét trên trang của Linux Mint.', 'Có, đọc và viết (ODRS).'],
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
          ['Giao diện tiếng Việt', '760/760 câu chữ (100%).', '1132/1177 (96%).', '47/306 (khoảng 15%).', '129/129 (100%).', 'Dưới 10%.'],
        ],
        weakerTitle: 'Chỗ các bên khác đang hơn App Center',
        weaker: [
          'GNOME Software và KDE Discover cập nhật firmware ngay trong cửa hàng.',
          'Các bên kia đều cho bạn chọn giữa gói của bản phân phối và Flatpak hay Snap. App Center chọn sẵn bản của hãng.',
          'Các cửa hàng kia chạy được trên nhiều bản Linux. App Center làm cho CaramOS (nền Linux Mint 22.3, Ubuntu 24.04) và không cài Snap.',
        ],
        sourcesTitle: 'Nguồn so sánh (mã nguồn, xem ngày 13 và 14/12/2026)',
        sources,
        notChecked: 'Ô “Không” nghĩa là mã nguồn của bên đó, ở phiên bản ghi trên, không có tính năng này. Bên nào thấy sai, bạn báo bọn mình sửa ngay.',
        report: ['Báo sai sót trên GitHub', issues],
      },
      faq: {
        title: 'Hỏi đáp về App Center',
        items: [
          ['App Center có mất tiền không?', 'Không. App Center là phần mềm mã nguồn mở theo giấy phép GPL-3.0, đi kèm CaramOS. Một số app có gói miễn phí giới hạn và gói trả phí của hãng, như Slack, Webex, Dropbox; trang của các app đó ghi rõ giới hạn.'],
          ['Máy CaramOS đang dùng có App Center mới nhất không?', 'Có. Máy tự nhận bản mới trong lần kiểm tra cập nhật hằng ngày, không phải cài lại CaramOS.'],
          ['App Center có gửi gì về máy chủ không?', 'Tìm ứng dụng hỏi trang ứng dụng VNLF để lấy danh sách app; cài app thì tải từ Flathub, kho Ubuntu hay kho của hãng. Nhờ tìm app chỉ gửi tên app và ghi chú bạn gõ. Báo cáo app gửi đúng những gì bạn thấy trong hộp thoại, kèm một mã rút ra từ mã máy, chỉ dùng cho báo cáo (không phải tên máy), để câu trả lời về đúng máy. Đăng nhập tài khoản VNLF thì App Center chỉ giữ mã đăng nhập, không giữ mật khẩu.'],
          ['Có cài được app trên Flathub không có trong danh sách không?', 'Được. Nút “Cài trên CaramOS” trên trang apps.vietnamlinuxfamily.net mở thẳng App Center ở đúng app đó. Máy chưa có Flatpak thì App Center cài Flatpak và kho Flathub trước.'],
          ['Viết đánh giá ngay trong App Center được không?', 'Chưa được. App Center hiện điểm trung bình từ trang ứng dụng VNLF, với app lấy từ trang đó; muốn chấm điểm thì bạn đăng nhập và viết đánh giá trên trang apps.vietnamlinuxfamily.net. App lỗi thì bấm Báo cáo app, nhóm CaramOS đọc từng báo cáo.'],
        ],
      },
      home: { link: 'Xem App Center làm được gì →' },
    },
    en: {
      seo: {
        title: 'CaramOS App Center 1.4: Linux apps from one place',
        description: 'The CaramOS App Center searches the Ubuntu archive, Flathub and 73 apps straight from their developers, such as VS Code, Chrome and Claude Code. Missing an app? Ask for it.',
        image: '/assets/og-app-center-1.4-en.jpg',
        imageAlt: 'CaramOS App Center 1.4: searching “chat cong ty” without accents finds Zalo, Slack and Mattermost, each with its source.',
      },
      navName: 'App Center',
      anchors: { vendor: 'from-developers', search: 'search', ask: 'ask-for-an-app', manage: 'manage', light: 'light', compare: 'compare', faq: 'faq' },
      hero: {
        pain: 'Every app installs a different way',
        title: 'App Center: one search, the developer’s own build',
        lead: 'One search box for the Ubuntu archive, Flathub and apps straight from their developers. Type “chat cong ty” (“company chat”, without the Vietnamese accents) and get Zalo, Slack and Mattermost. Click Install, type your password and you are done, even for VS Code from Microsoft’s repository or Claude Code from Anthropic’s. The latest version, 1.4.1, came out on 14 December 2026.',
        cta: 'Download CaramOS',
        link: 'See the comparison ↓',
        image: [`${shots}/app-center-1-4-tim-khong-dau.webp`, 'App Center, Find apps: chat cong ty typed without accents finds Zalo, Teams for Linux, Slack, Element, Mattermost, Rocket.Chat and Webex, each with its source.', 1280, 752],
        caption: 'Searching “chat cong ty” without accents (the App Center in Vietnamese). Every app shows its source: the developer’s apt repository, the developer’s .deb, Flathub, or a community build such as Zalo.',
        facts: [
          ['73 apps', 'straight from the developer’s repository, files or releases'],
          ['Nearly 2,000 apps', 'from the Ubuntu archive, in the same search'],
          ['62 MB', 'of RAM when open and idle, on a 4 GB computer'],
          ['Vietnamese', 'throughout, 760 of 760 strings'],
        ],
      },
      vendor: {
        title: 'The developer’s own build, with its source on every app',
        lead: 'VS Code comes from Microsoft’s repository, Chrome from Google’s .deb, Claude Code from Anthropic’s repository. For an app with its own repository, the App Center adds it, checks the developer’s signing key, then installs. New versions from the developer show under Updates like any other app.',
        points: [
          'When the developer has a good package, the App Center installs it and hides that app’s Flathub copy, so there is no guessing which one to pick.',
          'A community build, such as Zalo for Linux, says who packages it, and the App Center asks before installing it.',
          'Downloads are checked against the SHA-256 or SHA-512 the developer publishes, for the apps whose developer publishes one.',
          'Removing an app marks the libraries it brought, and Cleanup can remove them too.',
        ],
        listTitle: 'The 73 apps from their developers',
        groups: [
          ['AI assistants', 'ChatGPT, Claude Desktop, LM Studio, AnythingLLM, Ollama, Cherry Studio, Chatbox, Open WebUI, Msty Studio, Pinokio, Stability Matrix'],
          ['Coding', 'Visual Studio Code, Zed, Grok Build (Cursor), Devin Desktop, Kiro, Antigravity IDE, Android Studio, Sublime Text, Sublime Merge, GitKraken, Warp'],
          ['Coding in the terminal', 'Claude Code, Codex CLI, GitHub Copilot CLI, Antigravity CLI, Devin CLI, Kilo Code CLI, Cline CLI, Goose, Crush, OpenCode'],
          ['Databases', 'DBeaver Community, Beekeeper Studio, pgAdmin 4, MongoDB Compass, HeidiSQL, Navicat Premium Lite, TablePlus'],
          ['Docker, API testing, SSH', 'Docker Engine, Postman, Hoppscotch, Insomnia, Tabby, Termius'],
          ['Chat, meetings, files, work', 'Slack, Signal, Element, Mattermost, Rocket.Chat, WeChat, Webex, TeamViewer, Dropbox, MEGA, Seafile, Notion, draw.io, AFFiNE, ClickUp, Vibe'],
          ['Office and everyday', 'Google Chrome, Microsoft Edge, Cốc Cốc, WPS Office, CHITUP Office, Zoom, AnyDesk, Ventoy'],
          ['Digital signatures, teaching', 'Ký số đa năng (FlyGo), VGCA_XeOnline, eXeLearning'],
        ],
        listNote: 'Zalo and OneDrive are community builds, and the App Center says so. The full list is in the App Center’s source code.',
        figures: [
          [`${shots}/app-center-1-4-vscode.webp`, 'The Visual Studio Code page in the App Center (Vietnamese): source is the developer’s apt repository, about 955 MB; strengths and things to know.', 'VS Code’s page: the official build from Microsoft’s repository, and what to know before installing.', 1280, 600],
          [`${shots}/app-center-1-4-dang-cai.webp`, 'The App Center installing Sublime Text from the developer’s apt repository, progress at 47%.', 'Installing Sublime Text from the developer’s repository. The sidebar shows what the App Center is doing.', 1280, 752],
        ],
      },
      search: {
        title: 'No accents, or just the job you need done, and the right app still shows up',
        lead: 'Search ignores accents, đ included: “tro ly ai” (“AI assistant”) finds LM Studio, Claude Desktop and ChatGPT. Typing the job, like “chat công ty” (company chat) or “quản lý học sinh” (managing students), works too, because each app carries the words Vietnamese users type when they look for it.',
        points: [
          'One search covers three places: the apps the App Center picked, the apps on the VNLF apps site (from Flathub), and nearly 2,000 apps of the Ubuntu archive.',
          'Apps that come with CaramOS say Installed instead of offering another Flathub copy.',
          'Short words match the start of a word only, so “ai” does not drag in every app with “mail” in it.',
        ],
        image: [`${shots}/app-center-1-4-tro-ly-ai.webp`, 'The App Center searching tro ly ai without accents: LM Studio, AnythingLLM, Cherry Studio, Chatbox, Zed, Claude Code, Codex CLI, Claude Desktop, ChatGPT, Warp, Crush, Devin CLI, Goose, OpenCode, each with its source.', 1280, 752],
        caption: 'Searching “tro ly ai”: AI assistants, each with its source.',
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
        head: ['', 'CaramOS App Center 1.4.1', 'GNOME Software 51.1', 'Ubuntu App Center (snap, 12/2026)', 'Software Manager, Linux Mint 22.3', 'KDE Discover 6.8.4'],
        rows: [
          ['Sources in one search', 'Ubuntu archive, Flathub, 73 apps straight from their developers. No Snap.', 'Distribution packages, Flatpak, firmware. Snap off by default; distributions may turn it on.', 'Snap and deb packages, one kind at a time, Snap first. No Flatpak.', 'Apt packages and Flatpak.', 'Distribution packages, Flatpak, Snap, firmware, KDE Store add-ons, as the distribution enables them.'],
          ['Install the developer’s own build (apt repository, .deb, AppImage)', 'Yes, from search: the App Center adds the developer’s repository and shows the source.', 'Opens downloaded .deb and .rpm files. Fedora has a switch for third-party repositories.', 'Opens a downloaded .deb file, with a warning.', 'Shows apps from repositories you added in Software Sources.', 'Opens downloaded .deb and .rpm files. Apt repositories are added with the distribution’s own tool.'],
          ['An app with several builds', 'Picks the developer’s build and hides the Flathub copy. No choice of another build.', 'One entry; pick the source on the app page.', 'Asks you to choose Snap or deb.', 'Pick the package type on the app page, with a setting for lists.', 'One entry, with a source switcher.'],
          ['Search without accents (“tro choi”)', 'Yes, đ included (type d).', 'Yes for apps with AppStream data, except đ.', 'Deb: no. Snap: not clear.', 'No.', 'Not clear: the AppStream library folds accents; not tried in Discover.'],
          ['Ratings and reviews', 'Shows the average rating from the VNLF apps site, for apps from that site.', 'Yes, read and write (ODRS).', 'Thumbs up or down for snaps.', 'Stars and reviews; reviews are written on Linux Mint’s site.', 'Yes, read and write (ODRS).'],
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
          ['Vietnamese interface', '760 of 760 strings (100%).', '1132 of 1177 (96%).', '47 of 306 (about 15%).', '129 of 129 (100%).', 'Under 10%.'],
        ],
        weakerTitle: 'Where the others are ahead of the App Center',
        weaker: [
          'GNOME Software and KDE Discover update firmware inside the store.',
          'The others all let you choose between the distribution’s package and Flatpak or Snap. The App Center picks the developer’s build for you.',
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
