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
// - 1.4.5 (tag v1.4.5, commit 8364184), read on 26/12/2026 for the long page: ui/wizard.py (nothing is ticked beforehand,
//   the foot shows the number of apps and their size), helper.py run_batch (one password for the whole batch, an app
//   that fails does not stop the others), ui/detail.py (Strengths, Good to know), source_choice.py (sources, the
//   recommended one with its reason, switching later), local_files.py (nothing in a .deb or an AppImage runs while it is
//   read; its own self-updating build comes first; an AppImage can run once without installing), protected.py ("Needed by
//   the system"; no removal that takes a part CaramOS needs), recipe_kinds/install.py (checksums and signing keys, when
//   the developer publishes them), ui/requests.py and help_board.py (asking works signed out; only the name and the note
//   are sent), auto_backup.py (the account keeps the last 10). Running now shows RAM and does not close apps. The search
//   table: each word was looked up in the catalog's keywords. The apps site had 1042 apps (its index.json, 26/12/2026).
// - The shelf (src/app-shelf-data.json, public/assets/apps): made by scripts/app-shelf.py from the same checkout.
// - The pictures of the Vietnamese page (public/assets/shots/ac-*): CaramOS 1.6.0 VM, App Center 1.4.4, 23/12/2026;
//   ac-da-cai, ac-dang-chay, ac-tep-tai-ve, ac-tim-ho, ac-bao-cao, ac-an-toan: CaramOS 1.7.0.2, App Center 1.4.5,
//   26/12/2026.
// - The pictures of the English page (public/assets/shots/en/ac-*): the same, with the English interface.
// - The other stores (comparison table): read from each one's source code at the version named, 13/12/2026. The
//   sources are listed under the table (`compare.sources`). Unsure cells say "chưa rõ" / "not clear".
const shots = '/assets/screenshots';
// CaramOS 1.6.0 windows on its wallpaper, all the same size (public/assets/shots, each with an -800w copy for phones).
const shot = (name, alt) => [`/assets/shots/${name}.webp`, alt, 1600, 1000];
const anchorsEn = { apps: 'apps', vendor: 'from-developers', search: 'search', ask: 'ask-for-an-app', manage: 'manage', light: 'light', compare: 'compare', faq: 'faq' };
const anchors = { apps: 'danh-sach', vendor: 'ban-chinh-hang', search: 'tim-kiem', ask: 'nho-tim', manage: 'quan-ly', light: 'nhe', compare: 'so-sanh', faq: 'hoi-dap' };
const site = 'https://apps.vietnamlinuxfamily.net/';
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
      // Owner, 26/12/2026: the home page stays short, this page explains properly: when you need it, where to click, what
      // happens then. Vietnamese is written on its own, the English has the same parts in its own words.
      hero: {
        title: 'App Center',
        lead: 'Cần Zalo, Chrome hay bộ văn phòng, bạn mở App Center, chọn app rồi bấm Cài đặt. Không phải lên mạng tìm tệp cài, không phải gõ lệnh. Cập nhật, gỡ app hay dọn máy cũng làm ở đây.',
        cta: 'Tải CaramOS',
        link: ['Xem có những app nào ↓', `#${anchors.apps}`],
        image: shot('app-center', 'App Center tìm văn phòng ra CHITUP Office, WPS Office, LibreOffice, ONLYOFFICE; bên cạnh là danh sách Đã cài với hai lựa chọn Cài lại, Gỡ'),
      },
      // The app shelf (AppShelf.jsx, app-shelf.js): the words around the data of app-shelf-data.json.
      shelf: {
        id: anchors.apps,
        title: 'Có những app nào',
        lead: '117 app chọn sẵn, đủ để làm việc, học và giải trí. Bấm vào một app để xem app đó làm gì, nặng bao nhiêu, có gì cần biết trước khi cài.',
        label: 'Nhóm app',
        open: 'zalo-full',
        groups: {
          familiar: 'Quen thuộc', office: 'Văn phòng', browser: 'Trình duyệt', chat: 'Chat, họp', education: 'Học tập',
          media: 'Ảnh, nhạc, phim', ai: 'Trợ lý AI', dev: 'Lập trình', tools: 'Tiện ích', work: 'Công ty, chữ ký số',
        },
        words: { source: 'Nguồn cài', size: 'Dung lượng', about: 'khoảng', pros: 'Điểm mạnh', cons: 'Cần biết' },
        sources: {
          flathub: 'Flathub', ubuntu: 'Kho phần mềm Ubuntu', caramos: 'Có sẵn trong CaramOS', 'caramos-package': 'Kho phần mềm CaramOS',
          'vendor-apt': 'Kho phần mềm của nhà phát triển', 'vendor-flatpak': 'Kho Flatpak của nhà phát triển',
          'vendor-deb': 'Tệp .deb của nhà phát triển', 'vendor-appimage': 'Tệp AppImage của nhà phát triển',
          'vendor-archive': 'Trang tải của nhà phát triển', cli: 'Trang GitHub của nhà phát triển',
          wine: 'Bản Windows, chạy qua Wine', community: 'Bản do cộng đồng làm', website: 'Trang web, mở trong cửa sổ riêng',
        },
        more: ['Ngoài 117 app này, ô tìm kiếm của App Center còn tìm trong hơn 1.000 app của ', ['trang ứng dụng VNLF', site], ' và gần 2.000 app trong kho Ubuntu.'],
        note: 'Zalo, Teams và OneDrive là bản do cộng đồng làm, LINE chạy qua Wine.',
      },
      find: {
        id: 'cai-ung-dung',
        title: 'Tìm và cài ứng dụng',
        lead: 'Chọn theo nhóm, gõ tên để tìm, hay mở tệp đã tải về, cách nào cũng cài được. Cài một lúc nhiều app thì máy vẫn chỉ hỏi mật khẩu một lần.',
        items: [
          {
            id: 'goi-y', title: 'Chọn theo nhóm, cài một lượt',
            lead: 'Máy vừa cài xong thì bắt đầu từ mục Gợi ý. App xếp theo nhóm văn phòng, trình duyệt, chat, học tập, lập trình… App Center không chọn sẵn app nào, bạn cần app nào thì đánh dấu app đó.',
            points: [
              'Cuối trang luôn ghi bạn đã chọn mấy app, tổng cộng nặng bao nhiêu.',
              'Bấm Cài một lần, App Center cài lần lượt từng app. Trong lúc đó bạn vẫn dùng máy, đóng cửa sổ cũng không sao.',
              'Một app bị lỗi thì những app còn lại vẫn được cài.',
            ],
            image: shot('ac-goi-y', 'App Center, mục Gợi ý: nhóm Bộ ứng dụng văn phòng đang mở, đã chọn ONLYOFFICE, nút Cài 1 ứng dụng'),
          },
          {
            id: anchors.search, title: 'Gõ tên app, hoặc gõ việc cần làm',
            lead: 'Không nhớ tên app vẫn tìm được. Bạn gõ việc muốn làm, hoặc tên phần mềm từng dùng trên Windows. App nào máy đã có thì ghi luôn là Đã cài.',
            table: {
              head: ['Bạn gõ', 'App Center tìm ra'],
              rows: [
                ['chat công ty', 'Zalo, Teams, Slack, Mattermost'],
                ['photoshop', 'GIMP'],
                ['luyện gõ', 'Klavaro, KTouch, Tux Typing'],
                ['quay màn hình', 'OBS Studio'],
                ['ghi chú', 'Obsidian, Notion, AFFiNE'],
              ],
            },
            image: shot('ac-tim', 'App Center tìm “chat công ty” ra Zalo, Teams for Linux, Slack, Element; tìm “trợ lý AI” ra LM Studio, AnythingLLM, Cherry Studio, Chatbox'),
          },
          {
            id: anchors.vendor, title: 'Xem kỹ rồi hãy cài',
            lead: 'Mỗi app có một trang riêng: app làm được gì, điểm mạnh, điều cần biết, nặng bao nhiêu và lấy từ đâu.',
            points: [
              '74 app lấy thẳng từ nơi làm ra app: VS Code lấy từ Microsoft, Chrome lấy từ Google.',
              'App có nhiều nguồn cài thì App Center chọn sẵn nguồn nên dùng và nói vì sao. Cài rồi vẫn đổi sang nguồn khác được.',
              'Bản do cộng đồng làm, như Zalo, được ghi rõ trên trang của app.',
              'Dùng app thấy sao, bạn đăng nhập tài khoản VNLF rồi viết đánh giá ngay trên trang đó.',
            ],
            image: shot('ac-nguon-cai', 'Trang Visual Studio Code đề xuất kho apt của hãng, trang GIMP đề xuất Flathub, nguồn còn lại nằm ở hàng dưới'),
          },
          {
            id: 'tep-tai-ve', title: 'Cài từ tệp đã tải về',
            lead: 'Nhiều app cho tải thẳng tệp .deb hoặc AppImage trên trang web của họ. Tải xong, bạn bấm đúp vào tệp, App Center cho xem tên app, phiên bản, dung lượng rồi mới hỏi có cài không.',
            points: [
              'App Center đã có app đó thì mời bạn cài bản của App Center, vì bản này tự cập nhật.',
              'Tệp AppImage chạy thử được trước khi cài.',
              'Đang xem app trên trang apps.vietnamlinuxfamily.net, bạn bấm “Cài trên CaramOS” là App Center mở đúng app đó.',
            ],
            image: shot('ac-tep-tai-ve', 'App Center mở tệp google-chrome-stable_current_amd64.deb và mời cài bản Google Chrome tự cập nhật; mở tệp AppImage của KeePassXC với ba nút Để sau, Chạy thử, Cài đặt'),
          },
        ],
      },
      manage: {
        id: anchors.manage,
        title: 'Quản lý app trên máy',
        lead: 'App cài từ App Center, cài bằng lệnh hay có sẵn trong máy, bạn đều xem và gỡ ở đây.',
        items: [
          {
            id: 'da-cai', title: 'Biết máy đang có những gì',
            lead: 'Mở mục Đã cài, bấm vào một app để xem app đó là gì, cài từ đâu, hôm nào, chiếm bao nhiêu chỗ. Muốn mở, cài lại hay gỡ thì bấm nút ngay trên trang đó.',
            points: [
              'App của bạn và các phần của hệ thống nằm ở hai mục riêng, không lẫn vào nhau.',
              'Phần hệ thống cũng có lời giải thích bằng tiếng Việt, để bạn biết nó là gì trước khi đụng vào.',
              'Dịch vụ chạy ngầm có nút Chạy, Dừng, Khởi động lại và Xem nhật ký.',
            ],
            image: shot('ac-da-cai', 'Mục Đã cài với Firefox, Flameshot, GIMP, Inkscape, Klavaro; trang GIMP ghi nguồn cài, phiên bản, dung lượng, kèm nút Mở, Cài lại, Gỡ'),
          },
        ],
        more: [
          {
            id: 'cap-nhat', title: 'Cập nhật và lịch sử',
            lead: 'App có bản mới hiện ở mục Cập nhật, bấm Cập nhật tất cả là xong. Mục Lịch sử ghi lại mọi thứ đã cài, gỡ, cập nhật trong 90 ngày. Lỡ tay gỡ nhầm app, bạn vào đây bấm Cài lại.',
            image: shot('ac-cap-nhat', 'Mục Cập nhật với nút Cập nhật tất cả; mục Lịch sử có Klavaro vừa gỡ kèm nút Cài lại'),
          },
          {
            id: 'don-dep', title: 'Khởi động và dọn dẹp',
            lead: 'Bật máy lên là một loạt app tự mở? Vào Khởi động cùng máy, gạt công tắc để tắt bớt. Ổ đĩa sắp đầy thì vào Dọn dẹp: thùng rác, tệp cài đã tải, phần không còn dùng, mỗi thứ ghi rõ dung lượng để bạn chọn xóa.',
            image: shot('ac-don-dep', 'Mục Khởi động cùng máy với công tắc cho từng app; mục Dọn dẹp báo dọn được khoảng 56 MB'),
          },
          {
            id: 'dang-chay', title: 'Xem app nào ngốn RAM',
            lead: 'Máy đang ì mà không rõ vì sao, bạn mở mục Đang chạy. App dùng nhiều bộ nhớ nhất nằm trên cùng, kèm số MB RAM và một dòng cho biết đó là app gì.',
            image: shot('ac-dang-chay', 'Mục Đang chạy: Firefox 696 MB RAM, màn hình nền Cinnamon 376 MB, App Center 101 MB, GIMP 95 MB'),
          },
          {
            id: 'sao-luu', title: 'Mang app sang máy khác',
            lead: 'Sắp cài lại máy hay đổi máy mới, bạn vào Sao lưu ứng dụng, lưu danh sách app ra một tệp vài KB. Sang máy kia mở tệp đó là cài lại một lượt, cả phòng máy của trường cũng làm được như vậy. Có tài khoản VNLF thì sao lưu thẳng lên mạng, sang máy kia chỉ cần đăng nhập. Bản sao lưu chỉ ghi tên app, còn tài liệu thì bạn chép riêng.',
            image: shot('ac-sao-luu', 'Mục Sao lưu ứng dụng: Lưu ra tệp, Mở tệp để cài lại, hoặc đăng nhập để sao lưu vào tài khoản'),
          },
        ],
      },
      ask: {
        id: anchors.ask,
        title: 'Thiếu app thì có người tìm hộ',
        lead: 'App bạn cần chưa có trong App Center? Gửi tên app đó, nhóm Vietnam Linux Family và những người đang dùng CaramOS sẽ cùng tìm.',
        steps: [
          ['Gửi tên app', 'Mở mục Nhờ tìm app, gõ tên app, ghi thêm bạn cần nó để làm gì rồi bấm Gửi. Không cần tài khoản.'],
          ['Mọi người cùng tìm', 'Lời nhờ hiện ở mục Tìm hộ người khác. Ai từng cài được thì gợi ý app hoặc viết cách làm.'],
          ['Có câu trả lời', 'Tìm được app thì lần đăng nhập sau máy báo cho bạn, vào bấm Cài đặt là xong. App chưa có bản Linux thì bọn mình cũng trả lời rõ.'],
        ],
        images: [
          shot('ac-nho-tim', 'Mục Nhờ tìm app: ô Tên app đã gõ Lark, bên dưới là nút Gửi'),
          shot('ac-tim-ho', 'Mục Tìm hộ người khác với những app đang cần tìm; trang Roblox đã có người gợi ý Sober'),
        ],
        more: [
          {
            id: 'tep-windows', title: 'Mở tệp cài của Windows',
            lead: 'Tệp .exe và .msi làm cho Windows nên không cài thẳng lên CaramOS được. Bạn cứ bấm đúp vào tệp, App Center đọc tên phần mềm ghi trong đó rồi gợi ý app làm được việc tương tự, chứ không chạy gì trong tệp.',
            image: shot('ac-tep-windows', 'App Center mở tệp LineInst.exe và gợi ý LINE, Telegram, Signal'),
          },
          {
            id: 'bao-cao', title: 'Báo khi app bị lỗi',
            lead: 'App không mở được, thông tin sai hay trông đáng ngờ, bạn bấm Báo cáo app trên trang của app. Trước khi gửi, bạn xem được toàn bộ những gì sẽ gửi đi; tên máy, tên người dùng, email đã được xóa khỏi đó. Câu trả lời hiện ở mục Nhờ tìm app.',
            image: shot('ac-bao-cao', 'Cửa sổ Báo cáo GIMP: chọn app bị gì, ghi chú, xem những gì sẽ gửi đi'),
          },
        ],
      },
      safe: {
        id: 'an-toan',
        title: 'Cài, gỡ mà không lo hỏng máy',
        lead: 'Phần nào máy cần để chạy thì App Center khóa lại. Còn lại, việc gì cũng nói trước cho bạn biết rồi mới làm.',
        image: shot('ac-an-toan', 'Hộp thoại Gỡ GIMP báo gỡ theo 13 thành phần chỉ GIMP dùng, tệp của bạn được giữ lại; mục Thành phần hệ thống ghi nhân Linux và firmware là Cần cho hệ thống'),
        facts: [
          ['Phần hệ thống được khóa', 'Những phần ghi “Cần cho hệ thống” không có nút Gỡ. Gỡ một app mà kéo theo phần CaramOS cần thì App Center dừng lại, máy không thay đổi gì.'],
          ['Nói trước khi gỡ', 'Hộp thoại ghi rõ những gì sẽ bị gỡ theo và những gì được giữ lại. Tệp trong thư mục của bạn vẫn còn nguyên.'],
          ['Kiểm tra tệp tải về', 'Nơi làm ra app có công bố mã kiểm tra hoặc chữ ký thì App Center đối chiếu trước, không khớp thì không cài.'],
          ['Không đụng tới nhân Linux và driver', 'App Center không cài hay đổi nhân Linux và driver card đồ họa. Hai phần này CaramOS lo riêng.'],
          ['Hỏi lại với bản cộng đồng', 'Zalo và OneDrive không phải do chính Zalo và Microsoft đóng gói cho Linux. App Center nói điều đó trước khi cài.'],
          ['Gỡ nhầm thì cài lại', 'App đã gỡ còn nằm trong Lịch sử 90 ngày, muốn dùng tiếp thì bấm Cài lại.'],
        ],
      },
      // Short answers of the same comparison the English page has in full; the sources are the same.
      compare: {
        title: 'So với cửa hàng ứng dụng khác',
        lead: 'Đọc từ mã nguồn của từng bên, ngày 13 và 14/12/2026.',
        versus: 'So với',
        head: ['', 'App Center CaramOS 1.4', 'GNOME Software 51.1', 'Ubuntu App Center, 12/2026', 'Linux Mint 22.3', 'KDE Discover 6.8.4'],
        rows: [
          ['Nguồn ứng dụng', 'Kho Ubuntu, Flathub, 74 app lấy thẳng từ nhà phát triển', 'Kho của bản phân phối, Flatpak', 'Snap, gói deb', 'Kho apt, Flatpak', 'Kho của bản phân phối, Flatpak'],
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
          ['App Center có mất tiền không?', 'Không. App Center có sẵn trong CaramOS, miễn phí và mở mã nguồn. Một số app như Slack, Dropbox có thêm gói trả phí riêng.'],
          ['Có phải tạo tài khoản không?', 'Không. Tìm, cài, cập nhật, gỡ và nhờ tìm app đều không cần tài khoản. Bạn chỉ cần tài khoản VNLF khi muốn viết đánh giá, bình luận hoặc sao lưu danh sách app lên mạng.'],
          ['App Center có nặng máy không?', 'Không. Mở rồi để yên, App Center dùng khoảng 70 MB RAM, đo bản 1.4.4 trên máy ảo 4 GB.'],
          ['Vì sao cài app phải nhập mật khẩu?', 'Cài và gỡ app là thay đổi máy, nên CaramOS hỏi mật khẩu để chắc đó là bạn. Cài nhiều app một lượt cũng chỉ hỏi một lần.'],
          ['App Center có cài được tệp .exe không?', 'Không. App Center đọc tên phần mềm trong tệp rồi gợi ý app dùng thay. Riêng LINE có sẵn trong danh sách và chạy qua Wine.'],
          ['App Center có tự cập nhật không?', 'Có. Mỗi ngày máy kiểm tra một lần, có bản mới thì tự cài.'],
          ['App trên Flathub không có trong danh sách thì cài thế nào?', 'Mở app đó trên apps.vietnamlinuxfamily.net, bấm “Cài trên CaramOS”.'],
          ['App Center gửi gì về máy chủ?', 'Khi bạn tìm, App Center lấy danh sách từ trang ứng dụng VNLF, có lúc gửi từ khóa lên để tìm thêm. Nhờ tìm app gửi tên app và ghi chú bạn gõ; tên app thì ai cũng thấy để tìm hộ. Báo cáo app gửi đúng những gì hiện trong cửa sổ, kèm một mã riêng để câu trả lời về đúng máy.'],
          ['Máy đang dùng Linux Mint thì có App Center không?', 'App Center làm riêng cho CaramOS. Máy đang chạy Linux Mint chuyển sang CaramOS được mà không phải cài lại từ đầu.', ['Chuyển từ Linux Mint sang CaramOS', '/linux-mint/']],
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
        lead: 'Need Chrome, VS Code or an office suite? Open the App Center, pick the app and click Install. No hunting for installers on the web, no commands. Updating, removing and cleaning up happen here too.',
        cta: 'Download CaramOS',
        link: ['See the apps ↓', `#${anchorsEn.apps}`],
        image: shot('en/app-center', 'The App Center: a search for music apps, each with an Install button, and the installed apps with a Remove item'),
      },
      shelf: {
        id: anchorsEn.apps,
        title: 'What you can install',
        lead: '117 picked apps for work, study and play. Click one to see what it does, how big it is and what to know before you install it.',
        label: 'App groups',
        open: 'google-chrome',
        groups: {
          familiar: 'Popular', office: 'Office', browser: 'Browsers', chat: 'Chat, meetings', education: 'Learning',
          media: 'Photo, music, video', ai: 'AI assistants', dev: 'Coding', tools: 'Tools', work: 'Work, signatures',
        },
        words: { source: 'Source', size: 'Size', about: 'about', pros: 'Strengths', cons: 'Good to know' },
        sources: {
          flathub: 'Flathub', ubuntu: 'Ubuntu software archive', caramos: 'Comes with CaramOS', 'caramos-package': 'CaramOS packages',
          'vendor-apt': 'The developer’s apt repository', 'vendor-flatpak': 'The developer’s Flatpak repository',
          'vendor-deb': 'The developer’s .deb file', 'vendor-appimage': 'The developer’s AppImage',
          'vendor-archive': 'The developer’s download page', cli: 'The developer’s GitHub page',
          wine: 'Windows version, through Wine', community: 'Community build', website: 'Website in its own window',
        },
        more: ['Beyond these 117, the search box also covers more than 1,000 apps on the ', ['VNLF apps site', site], ' and nearly 2,000 in the Ubuntu archive.'],
        note: 'Zalo, Teams and OneDrive are community builds; LINE runs through Wine.',
      },
      find: {
        id: 'install-apps',
        title: 'Find and install apps',
        lead: 'Pick from a group, search by name or open a file you downloaded. However many apps you install at once, you type your password once.',
        items: [
          {
            id: 'suggestions', title: 'Pick by group, install in one go',
            lead: 'On a fresh computer, start with Suggestions. Apps are grouped by office, browsers, chat, learning, coding and more. Nothing is ticked for you: choose only what you need.',
            points: [
              'The bottom of the page always shows how many apps you picked and how much space they take.',
              'Click Install once and they go in one after another. Keep using the computer meanwhile, or close the window.',
              'If one app fails, the rest are still installed.',
            ],
            image: shot('en/ac-suggestions', 'The App Center’s Suggestions page: Pick the apps you need, with groups for office suites, browsers, chat, tools, music and education'),
          },
          {
            id: anchorsEn.search, title: 'Search by name, or by what you want to do',
            lead: 'You do not need to know what an app is called. Type the job, or the name of a program you used on Windows. Apps you already have say Installed.',
            table: {
              head: ['You type', 'The App Center finds'],
              rows: [
                ['photoshop', 'GIMP'],
                ['team chat', 'Slack, Mattermost, Element, Teams'],
                ['AI assistant', 'ChatGPT, Claude Desktop, Cherry Studio'],
                ['screen recorder', 'OBS Studio'],
                ['notes', 'Obsidian, Notion, AFFiNE'],
              ],
            },
            image: shot('en/ac-search', 'Searching the App Center for team chat finds Zalo, Teams for Linux, Slack, Element and Mattermost, each with its source'),
          },
          {
            id: anchorsEn.vendor, title: 'Read about it before you install',
            lead: 'Every app has its own page: what it does, its strengths, what to watch out for, its size and where it comes from.',
            points: [
              '74 apps come straight from the people who make them: VS Code from Microsoft, Chrome from Google.',
              'When an app has several sources, the App Center selects the one it recommends and says why. You can switch later.',
              'Community builds, such as Teams for Linux, are marked as such.',
              'Tried it? Sign in with a VNLF account and leave a review on the same page.',
            ],
            image: shot('en/ac-source', 'The Visual Studio Code page: the developer’s apt repository is recommended and selected, Flathub is listed below it'),
          },
          {
            id: 'downloaded-files', title: 'Open a file you downloaded',
            lead: 'Some apps are only offered as a .deb or AppImage on their own site. Double-click the file and the App Center shows its name, version and size before it asks whether to install.',
            points: [
              'If the App Center already has that app, it suggests its own version, because that one stays up to date.',
              'An AppImage can be tried first, without installing it.',
              'On apps.vietnamlinuxfamily.net, click “Install on CaramOS” and the App Center opens at that app.',
            ],
            image: shot('en/ac-downloaded-file', 'The App Center opening a Visual Studio Code .deb and suggesting the version that updates by itself; a KeePassXC AppImage with the buttons Later, Try it and Install'),
          },
        ],
      },
      manage: {
        id: anchorsEn.manage,
        title: 'Look after what is installed',
        lead: 'Whether an app came from the App Center, the command line or with the computer, you see it and remove it here.',
        items: [
          {
            id: 'installed', title: 'See what is on the computer',
            lead: 'Open Installed and click an app: what it is, where it came from and when, how much space it takes. Open, reinstall or remove it right there.',
            points: [
              'Your apps and the parts of the system are on two separate pages.',
              'System parts are explained in plain words too, so you know what something is before you touch it.',
              'Background services have Start, Stop, Restart and View logs.',
            ],
            image: shot('en/ac-installed', 'The Installed page with Firefox, Flameshot, GIMP and Inkscape; the GIMP page shows its source, version and size, with Open, Reinstall and Remove'),
          },
        ],
        more: [
          {
            id: 'history', title: 'Updates and history',
            lead: 'New versions appear under Updates; click Update all. History lists everything installed, removed and updated in the last 90 days. Removed the wrong app? Click Install again.',
            image: shot('en/ac-history', 'The History page: Inkscape and GIMP installed today, Audacity removed with an Install again button'),
          },
          {
            id: 'startup', title: 'Startup and cleanup',
            lead: 'Too many apps opening when you log in? Switch them off under Startup apps. Running out of space? Cleanup lists the trash, old installers and parts nothing uses, each with its size, and you choose what goes.',
            image: shot('en/ac-startup', 'The Startup apps page with a switch for each app: CopyQ on, Flameshot and the Welcome Screen off'),
          },
          {
            id: 'running', title: 'Find what is using the memory',
            lead: 'When the computer feels slow, open Running now. Whatever uses the most memory is at the top, with the amount and a line saying what it is.',
            image: shot('en/ac-running', 'The Running now page: Firefox 618 MB RAM, the Cinnamon desktop 357 MB, the App Center 102 MB, GIMP 95 MB'),
          },
          {
            id: 'backup', title: 'Take your apps to another computer',
            lead: 'Before you reinstall or change computers, save your list of apps to a file of a few kilobytes. Open it on the other computer and everything is installed again, on one machine or a whole school lab. With a VNLF account you can keep the list online and just sign in on the other computer. It holds app names only, so copy your documents separately.',
            image: shot('en/ac-backup', 'The Back up apps page: save to a file, install from a backup, or sign in to back up to your account'),
          },
        ],
      },
      ask: {
        id: anchorsEn.ask,
        title: 'Missing an app? People will look for it',
        lead: 'If the App Center does not have what you need, send its name. The Vietnam Linux Family and other CaramOS users look for it together.',
        steps: [
          ['Send the name', 'Open Ask for an app, type the name and what you need it for, and click Send. No account needed.'],
          ['Everyone looks', 'Your request shows under Help others find. Anyone who got the app working can suggest it or write how.'],
          ['You get an answer', 'When the app is found, the computer tells you the next time you log in, and you click Install. If there is no Linux version, we say so.'],
        ],
        images: [
          shot('en/ac-ask', 'The Ask for an app page: Autodesk Fusion typed as the name, a note, and the Send button'),
          shot('en/ac-help-others', 'The Help others find page with the apps people are looking for; for Roblox somebody has suggested Sober'),
        ],
        more: [
          {
            id: 'windows-installers', title: 'Opening a Windows installer',
            lead: 'An .exe or .msi is made for Windows, so it does not install on CaramOS. Double-click it anyway: the App Center reads the name of the program in the file and suggests apps that do the same job. Nothing in the file runs.',
            image: shot('en/ac-windows-file', 'The App Center opening Photoshop_Set-Up.exe and suggesting GIMP, Krita, Pinta, MyPaint and Photoflare'),
          },
          {
            id: 'report', title: 'Reporting a broken app',
            lead: 'An app does not open, its details are wrong or it looks suspicious? Click Report this app on its page. You see everything that will be sent first, with your computer’s name, your user name and e-mail addresses already taken out. The answer comes back under Ask for an app.',
            image: shot('en/ac-report', 'The Report GIMP window: what is wrong, a note, and what will be sent'),
          },
        ],
      },
      safe: {
        id: 'safe',
        title: 'Install and remove without breaking anything',
        lead: 'What the computer needs to run is locked. For the rest, the App Center tells you what will happen before it does it.',
        image: shot('en/ac-safe', 'The Remove GIMP dialog: 13 parts that only GIMP uses go too, your files stay; under System parts the Linux kernel and the firmware are marked Needed by the system'),
        facts: [
          ['System parts are locked', 'Anything marked “Needed by the system” has no Remove button. If removing an app would take away something CaramOS needs, the App Center stops and changes nothing.'],
          ['You are told before a removal', 'The dialog lists what goes with the app and what stays. The files in your home folder are never touched.'],
          ['Downloads are checked', 'When the developer publishes a checksum or a signing key, the App Center checks the download against it and refuses one that does not match.'],
          ['The kernel and drivers are left alone', 'The App Center does not install or change the Linux kernel or graphics drivers. CaramOS looks after those separately.'],
          ['Community builds ask first', 'Zalo and OneDrive for Linux are not packaged by Zalo or Microsoft. The App Center says so before it installs them.'],
          ['Removals can be undone', 'A removed app stays in History for 90 days, with an Install again button.'],
        ],
      },
      // The same comparison as the Vietnamese page, from the same sources.
      compare: {
        title: 'Compared with other app stores',
        lead: 'Read from each project’s source code on 13 and 14 December 2026.',
        versus: 'Compared with',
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
          ['Do I need an account?', 'No. Finding, installing, updating, removing and asking for apps all work without one. A VNLF account is only for writing reviews and comments and for backing up your list of apps online.'],
          ['Is it heavy?', 'No. Open and idle, it uses about 70 MB of RAM, measured with version 1.4.4 on a virtual machine with 4 GB.'],
          ['Why does it ask for my password?', 'Installing and removing apps changes the computer, so CaramOS checks that it is you. Several apps at once still ask only once.'],
          ['Can it install .exe files?', 'No. It reads the name of the program in the file and suggests apps to use instead. LINE is the exception: it is in the list and runs through Wine.'],
          ['Does the App Center update itself?', 'Yes. The computer checks once a day and installs a new version by itself.'],
          ['Can I install a Flathub app that is not in the list?', 'Yes. Open the app on apps.vietnamlinuxfamily.net and click “Install on CaramOS”.'],
          ['What does the App Center send to a server?', 'It gets its list from the VNLF apps site when you search, and sometimes sends your search words to find more. Ask for an app sends the name and note you type; anyone can see the name, so they can help. Report this app sends what the window shows, with an ID so the answer reaches your computer.'],
          ['I use Linux Mint. Can I have the App Center?', 'It is made for CaramOS only. A computer running Linux Mint can be turned into CaramOS without reinstalling.', ['From Linux Mint to CaramOS', '/en/linux-mint/']],
        ],
        // The question about memory keeps the address of the section it replaced.
        ids: [undefined, undefined, anchorsEn.light],
      },
      home: { link: 'See what the App Center can do →' },
    },
  };
}
