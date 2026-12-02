// The Vietnamese typing page (/go-tieng-viet/, /en/vietnamese-typing/), in Vietnamese and English. content.js adds it
// to copy.vi and copy.en as `typing`, before its typography pass; the home page's typing section links here.
//
// Facts, checked on 2/12/2026:
// - CaramOS: config/hooks/live/0150-fcitx5-lotus.hook.chroot and the v1_0_9 migration in the CaramOS repo (Fcitx5 +
//   Lotus from Lotus's own apt repository, Telex, the "Preedit" mode, Unicode, Ctrl+Shift as Fcitx5's trigger keys,
//   no input method in password fields); the release notes on the home page (live USB since 1.3.3, settings kept and
//   every session in V since 1.3.4, hidden password typing since 1.5.1, Convert to Unicode since 1.5.0).
// - Lotus 7.0.1, the version on CaramOS 1.5.2: src/lotus-config.h (input methods, output charsets, modes, defaults:
//   spell check, auto restore, free marking, oà/uý and macros on) and po/vi.po (the Vietnamese labels quoted below),
//   README (GPL-3.0-or-later, a fork of VMK, engine ported from bamboo-core).
// - Other distributions: Ubuntu noble ships fcitx5-unikey 5.1.2 and ibus-unikey (Launchpad); IBus Bamboo's README
//   says the project has stalled and points to fcitx5-unikey. The Ubuntu steps were not retried on a fresh Ubuntu,
//   and the page says so.
// Not claimed: typing inside the installer (it does not work; the page says so), typing in Zalo, Wayland.
const shots = '/assets/screenshots';
const lotusSite = 'https://lotusinputmethod.github.io/';
const lotusRepo = 'https://github.com/LotusInputMethod/fcitx5-lotus';
const bambooRepo = 'https://github.com/BambooEngine/ibus-bamboo';
const unikeyRepo = 'https://github.com/fcitx/fcitx5-unikey';
const anchors = { caramos: 'tren-caramos', change: 'doi-kieu-go', lotus: 'bo-go-lotus', others: 'ubuntu-linux-mint', old: 'van-ban-cu', limits: 'han-che', faq: 'hoi-dap' };

const issues = 'https://github.com/VN-Linux-Family/CaramOS/issues';

export function typingCopy() {
  return {
    vi: {
      seo: {
        title: 'Gõ tiếng Việt trên Linux: CaramOS có sẵn bộ gõ Lotus',
        description: 'Gõ tiếng Việt trên Linux cần bộ gõ nào, cài trên Ubuntu, Linux Mint thế nào? CaramOS có sẵn bộ gõ Lotus, kiểu Telex hay VNI, bật máy lên là gõ được.',
      },
      // The breadcrumb's name for this page (the page is not in the menu).
      navName: 'Gõ tiếng Việt',
      anchors,
      hero: {
        title: 'Gõ tiếng Việt trên Linux: với CaramOS, bật máy lên là gõ được',
        // The reader's problem first, then the answer, for readers and search engines.
        lead: 'Trên Ubuntu hay Linux Mint, muốn gõ tiếng Việt có dấu, bạn thường phải tự tìm bộ gõ, cài rồi bật lên. CaramOS cài và bật sẵn bộ gõ Lotus, nên vừa đăng nhập là gõ được kiểu Telex, như máy Windows đã bật sẵn Unikey. Quen gõ VNI thì đổi trong Cài đặt Lotus.',
        cta: 'Tải CaramOS',
        link: 'Quen gõ VNI? Xem cách đổi',
        image: [`${shots}/go-tieng-viet-150.webp`, 'Gõ tiếng Việt kiểu Telex trong trình soạn thảo ngay sau khi cài CaramOS 1.5.2; khay hệ thống hiện chữ V'],
        caption: 'Gõ Telex trong trình soạn thảo ngay sau khi cài CaramOS 1.5.2. Chữ V ở khay hệ thống nghĩa là đang gõ tiếng Việt.',
        facts: [
          ['Bộ gõ', 'Lotus chạy trên Fcitx5, bật sẵn ở cả bản Cinnamon và bản Xfce'],
          ['Kiểu gõ', 'Telex; đổi sang VNI hay VIQR trong Cài đặt Lotus'],
          ['Sang tiếng Anh', 'bấm Ctrl+Shift, chữ V ở khay hệ thống đổi thành chữ A'],
        ],
      },
      caramos: {
        title: 'Gõ tiếng Việt trên CaramOS',
        lead: 'Không phải cài thêm gì, cứ thế mà gõ:',
        steps: [
          ['Mở chỗ gõ chữ', 'Trình soạn thảo, trình duyệt hay ô tìm kiếm của menu Start.'],
          ['Gõ kiểu Telex', 'Gõ {{tieengs Vieetj}} ra “tiếng Việt”, gõ {{dd}} ra “đ”.'],
          ['Bấm Ctrl+Shift khi cần gõ tiếng Anh', 'Chữ V ở khay hệ thống đổi thành chữ A trong ô vuông. Bấm Ctrl+Shift lần nữa để quay lại tiếng Việt.'],
        ],
        alsoTitle: 'CaramOS đã chỉnh sẵn',
        also: [
          'Đăng nhập là bộ gõ chạy, và lần nào cũng bắt đầu ở tiếng Việt.',
          'Chạy thử từ USB, chưa cài vào máy, đã gõ được tiếng Việt.',
          'Lotus nhớ những gì bạn chỉnh, như kiểu gõ, kiểm tra chính tả hay phím tắt; tắt máy bật lại vẫn còn.',
          'Ô mật khẩu tự bỏ qua bộ gõ. Đang bật tiếng Việt mà gõ mật khẩu “bans” thì máy vẫn nhận “bans”, không thành “bán”, và không chữ nào hiện ra.',
          'Ứng dụng cài từ Flathub cũng gõ được tiếng Việt, không phải chỉnh gì thêm.',
        ],
      },
      change: {
        title: 'Đổi kiểu gõ: Telex, VNI hay VIQR',
        lead: 'Quen gõ VNI từ hồi dùng Unikey? Đổi trong Cài đặt Lotus:',
        steps: [
          ['Mở Cài đặt Lotus', 'Bấm menu Start, gõ chữ “Lotus” rồi chọn mục cài đặt của Lotus.'],
          ['Vào mục Tổng quan', 'Chọn kiểu bạn quen ở ô Kiểu gõ.'],
          ['Gõ thử', 'Kiểu bạn chọn được giữ cho cả những lần bật máy sau.'],
        ],
        tableTitle: 'Các kiểu gõ có trong Lotus',
        head: ['Kiểu gõ', 'Gõ thế nào'],
        rows: [
          ['Telex', 'Thêm dấu bằng chữ cái: s sắc, f huyền, r hỏi, x ngã, j nặng; {{aa}} ra â, {{aw}} ra ă, {{ow}} ra ơ, {{uw}} ra ư, {{dd}} ra đ. CaramOS chọn sẵn kiểu này.'],
          ['VNI', 'Thêm dấu bằng số: 1 sắc, 2 huyền, 3 hỏi, 4 ngã, 5 nặng; {{a6}} ra â, {{a8}} ra ă, {{o7}} ra ơ, {{u7}} ra ư, {{d9}} ra đ.'],
          ['VIQR', 'Thêm dấu bằng ký hiệu: \' sắc, ` huyền, ? hỏi, ~ ngã, . nặng; {{a^}} ra â, {{a(}} ra ă, {{o+}} ra ơ, {{u+}} ra ư, {{dd}} ra đ.'],
          ['Telex + VNI, Telex + VNI + VIQR', 'Gõ được mấy kiểu cùng lúc, hợp với máy dùng chung: người quen Telex, người quen VNI.'],
          ['Microsoft layout', 'Theo bàn phím tiếng Việt của Windows.'],
          ['VNI Bàn phím tiếng Pháp', 'Kiểu VNI cho bàn phím kiểu Pháp.'],
          ['Custom', 'Tự chọn phím cho từng dấu.'],
        ],
        charset: 'Lotus gõ ra chữ Unicode, bảng mã mà mọi văn bản và trang web bây giờ dùng. Cần sửa văn bản soạn bằng phông .VnTime thì đổi ô Bảng mã sang TCVN3 (ABC); phông VNI-Times thì chọn VNI Windows.',
      },
      lotus: {
        title: 'Về bộ gõ Lotus',
        lead: 'Lotus là bộ gõ tiếng Việt mã nguồn mở (GPL-3.0) do các lập trình viên Việt Nam làm, phát triển tiếp từ bộ gõ VMK và lõi gõ của Bamboo. CaramOS lấy Lotus thẳng từ kho phần mềm của dự án, nên khi Lotus ra bản mới, máy bạn nhận nó cùng các bản cập nhật khác.',
        items: [
          ['Kiểm tra chính tả', 'Bật sẵn. Gõ một từ không phải tiếng Việt như “windows”, Lotus trả lại đúng các phím bạn đã gõ.'],
          ['Bỏ dấu tự do', 'Gõ dấu ngay sau nguyên âm hay ở cuối từ đều được, Lotus tự đặt dấu vào đúng chỗ.'],
          ['Dấu kiểu mới', 'Lotus bỏ dấu kiểu oà, uý. Quen kiểu òa, úy thì bỏ chọn ô “Sử dụng oà, uý” trong Cài đặt Lotus.'],
          ['Gõ tắt', 'Bật sẵn. Thêm từ gõ tắt của riêng bạn, ví dụ {{vn}} ra “Việt Nam”.'],
          ['Gạch chân chữ đang gõ', 'CaramOS để Lotus ở chế độ Gạch chân: chữ đang gõ có gạch chân, gõ xong từ thì thành chữ thường. Muốn bỏ gạch chân, chọn chế độ khác ở ô Chế độ.'],
          ['Chữ V và chữ A', 'Khay hệ thống hiện chữ V khi gõ tiếng Việt, chữ A trong ô vuông khi gõ tiếng Anh. Bấm vào biểu tượng cũng chuyển được.'],
        ],
        link: ['Trang dự án Lotus', lotusSite],
      },
      others: {
        title: 'Gõ tiếng Việt trên Ubuntu, Linux Mint và các bản Linux khác',
        lead: 'Linux có hai khung bộ gõ là IBus và Fcitx5, và bộ gõ tiếng Việt nào cũng chạy trên một trong hai. Bốn bộ gõ người Việt hay dùng:',
        head: ['Bộ gõ', 'Chạy trên', 'Cài từ đâu', 'Ghi chú'],
        rows: [
          ['Lotus (fcitx5-lotus)', 'Fcitx5', 'Kho phần mềm riêng của dự án Lotus', 'Bộ gõ của CaramOS. Trang dự án có hướng dẫn cài cho Ubuntu, Debian, Fedora, Arch và NixOS.', lotusRepo],
          ['Unikey (fcitx5-unikey)', 'Fcitx5', 'Kho phần mềm của Ubuntu, gói fcitx5-unikey', 'Dùng lõi gõ của Unikey. Trang IBus Bamboo khuyên chuyển sang bộ gõ này.', unikeyRepo],
          ['Unikey (ibus-unikey)', 'IBus', 'Kho phần mềm của Ubuntu, gói ibus-unikey', 'Dành cho IBus, khung bộ gõ của GNOME trên Ubuntu.'],
          ['Bamboo (ibus-bamboo)', 'IBus', 'PPA của dự án', 'Trang dự án ghi đã lâu không được phát triển, có thể không được duy trì nữa.', bambooRepo],
        ],
        stepsTitle: 'Ví dụ: cài Unikey cho Fcitx5 trên Ubuntu 24.04 hay Linux Mint 22',
        steps: [
          ['Cài Fcitx5 và Unikey', 'Mở Terminal, chạy {{sudo apt install fcitx5 fcitx5-unikey fcitx5-config-qt}}.'],
          ['Cho Fcitx5 chạy khi đăng nhập', 'Chạy {{im-config -n fcitx5}}, rồi đăng xuất và đăng nhập lại.'],
          ['Thêm Unikey', 'Mở Fcitx 5 Configuration, thêm Unikey vào danh sách bộ gõ ở cột bên trái. Fcitx5 chuyển bộ gõ bằng Ctrl+Space.'],
        ],
        note: 'Bọn mình chưa làm lại từng bước này trên một máy Ubuntu mới cài; tên gói lấy từ kho phần mềm Ubuntu 24.04. Mỗi bộ gõ có hướng dẫn riêng trên trang của nó.',
        caramos: 'Ngại tự cài? CaramOS dựa trên Linux Mint 22.3, bộ gõ Lotus đã cài và bật sẵn.',
        cta: 'Tải CaramOS',
      },
      old: {
        title: 'Văn bản cũ gõ bằng .VnTime, VNI-⁠Times bị lỗi chữ?',
        lead: 'Văn bản soạn thời còn dùng bảng mã TCVN3 hay VNI chỉ hiện đúng khi máy có phông cũ. Máy mới không có phông đó, nên “CỘNG HÒA XÃ HỘI” hiện thành “CéNG HßA X· HéI”.',
        points: [
          'Trên CaramOS, từ bản 1.5.0: bấm chuột phải vào tệp, chọn Chuyển mã sang Unicode.',
          'CaramOS ghi ra tệp mới có “(Unicode)” trong tên, nằm ngay cạnh tệp cũ, dùng phông Times New Roman. Tệp cũ giữ nguyên.',
          'Mở tệp mới là gõ tiếp bằng Lotus như mọi văn bản khác.',
        ],
        image: [`${shots}/unicode-convert-150.webp`, 'Chuyển mã sang Unicode xong: tệp “Công văn năm 2005 (Unicode).docx” nằm cạnh tệp cũ trong Tệp'],
      },
      limits: {
        title: 'Những chỗ chưa ổn',
        lead: 'Hai chỗ bọn mình biết là chưa ổn, ghi ra đây để bạn khỏi mất công tìm:',
        items: [
          'Trong trình cài đặt CaramOS, bộ gõ chưa chạy nên chỉ gõ được chữ không dấu. Cài xong, đăng nhập là gõ bình thường.',
          'Cài đặt Lotus và cửa sổ cấu hình Fcitx5 còn vài chữ tiếng Anh.',
        ],
        report: ['Gặp lỗi khi gõ tiếng Việt? Báo cho bọn mình', issues],
      },
      faq: {
        title: 'Hỏi đáp về gõ tiếng Việt trên Linux',
        items: [
          ['Linux có gõ tiếng Việt được không?', 'Được. Linux có nhiều bộ gõ tiếng Việt miễn phí như Lotus, Unikey (fcitx5-unikey, ibus-unikey) và Bamboo. Trên Ubuntu hay Linux Mint, bạn cài một bộ gõ rồi bật lên. CaramOS thì có sẵn bộ gõ Lotus, bật máy lên là gõ được kiểu Telex.'],
          ['Có Unikey cho Linux không?', 'Bản UniKey bạn quen là phần mềm cho Windows. Trên Linux có fcitx5-unikey và ibus-unikey dùng lõi gõ của Unikey, cài được từ kho phần mềm của Ubuntu. CaramOS dùng Lotus, gõ Telex hay VNI như Unikey.'],
          ['Chuyển giữa tiếng Việt và tiếng Anh thế nào?', 'Trên CaramOS, bấm Ctrl+Shift. Khay hệ thống hiện chữ V khi gõ tiếng Việt, chữ A trong ô vuông khi gõ tiếng Anh. Bấm vào biểu tượng đó cũng chuyển được.'],
          ['Gõ kiểu VNI trên CaramOS được không?', 'Được. Mở Cài đặt Lotus, vào mục Tổng quan, chọn VNI ở ô Kiểu gõ. Lotus còn có VIQR, Telex + VNI và kiểu bàn phím Microsoft.'],
          ['Sao chữ đang gõ có gạch chân?', 'Vì CaramOS để Lotus ở chế độ Gạch chân: chữ đang gõ có gạch chân, gõ xong từ thì thành chữ thường. Lotus có các chế độ không gạch chân ở ô Chế độ trong Cài đặt Lotus. Ứng dụng nào gõ sai ở chế độ mới thì bạn chọn lại Gạch chân.'],
          ['Máy đang dùng Ubuntu hay Linux Mint có cài Lotus được không?', 'Được. Lotus có kho phần mềm riêng và hướng dẫn cài cho Ubuntu, Debian, Fedora, Arch và NixOS trên trang của dự án.', ['Hướng dẫn cài Lotus', `${lotusSite}#installation`]],
          ['Mở văn bản cũ thấy toàn chữ lỗi thì làm sao?', 'Nếu văn bản gõ bằng phông .VnTime hay VNI-Times: trên CaramOS, bấm chuột phải vào tệp, chọn Chuyển mã sang Unicode. Tệp mới có “(Unicode)” trong tên, tệp cũ giữ nguyên.'],
          ['Chạy thử từ USB có gõ tiếng Việt được không?', 'Được, từ bản 1.3.3. Riêng trong trình cài đặt thì chưa gõ được chữ có dấu.'],
        ],
      },
    },
    en: {
      seo: {
        title: 'Vietnamese typing on Linux: Lotus comes ready on CaramOS',
        description: 'Which input method types Vietnamese on Linux, and how to set one up on Ubuntu or Linux Mint. CaramOS comes with Lotus, Telex or VNI, ready at first login.',
      },
      navName: 'Vietnamese typing',
      anchors,
      hero: {
        title: 'Vietnamese typing on Linux: ready on CaramOS from the first login',
        lead: 'On Ubuntu or Linux Mint, typing Vietnamese with its marks usually means finding an input method, installing it and turning it on. CaramOS installs and turns on the Lotus input method for you, so Telex works as soon as you log in, like a Windows computer with Unikey already running. Prefer VNI? Switch in the Lotus settings.',
        cta: 'Download CaramOS',
        link: 'Prefer VNI? See how to switch',
        image: [`${shots}/go-tieng-viet-150.webp`, 'Typing Vietnamese with Telex in the text editor right after installing CaramOS 1.5.2; the tray shows V'],
        caption: 'Telex in the text editor right after installing CaramOS 1.5.2. The V in the tray means Vietnamese typing is on.',
        facts: [
          ['Input method', 'Lotus on Fcitx5, on in both the Cinnamon and the Xfce edition'],
          ['Typing style', 'Telex; switch to VNI or VIQR in the Lotus settings'],
          ['To English', 'press Ctrl+Shift; the V in the tray turns into an A'],
        ],
      },
      caramos: {
        title: 'Typing Vietnamese on CaramOS',
        lead: 'Nothing to install; just start typing:',
        steps: [
          ['Open somewhere you can type', 'The text editor, a browser or the Start menu’s search.'],
          ['Type Telex', '{{tieengs Vieetj}} gives “tiếng Việt”, {{dd}} gives “đ”.'],
          ['Press Ctrl+Shift for English', 'The V in the tray turns into a boxed A. Press Ctrl+Shift again to go back to Vietnamese.'],
        ],
        alsoTitle: 'Already set up',
        also: [
          'Log in and the input method is running, always starting in Vietnamese.',
          'The live session from USB types Vietnamese too, before you install.',
          'Lotus remembers what you change, such as the typing style, spell checking or shortcuts, after a restart too.',
          'Password boxes bypass the input method. Typing the password “bans” with Vietnamese on still gives “bans”, not “bán”, and nothing shows in clear.',
          'Apps installed from Flathub type Vietnamese too, with nothing to set up.',
        ],
      },
      change: {
        title: 'Switching between Telex, VNI and VIQR',
        lead: 'Used to VNI from Unikey? Switch in the Lotus settings:',
        steps: [
          ['Open the Lotus settings', 'Open the Start menu, type “Lotus” and pick the Lotus settings (Cài đặt Lotus).'],
          ['Go to General (Tổng quan)', 'Pick your style under Input Method (Kiểu gõ).'],
          ['Try it', 'Your choice is kept for later logins too.'],
        ],
        tableTitle: 'Typing styles in Lotus',
        head: ['Style', 'How it types'],
        rows: [
          ['Telex', 'Letters add the marks: s acute, f grave, r hook, x tilde, j dot below; {{aa}} gives â, {{aw}} ă, {{ow}} ơ, {{uw}} ư, {{dd}} đ. CaramOS’s default.'],
          ['VNI', 'Digits add the marks: 1 acute, 2 grave, 3 hook, 4 tilde, 5 dot below; {{a6}} gives â, {{a8}} ă, {{o7}} ơ, {{u7}} ư, {{d9}} đ.'],
          ['VIQR', 'Symbols add the marks: \' acute, ` grave, ? hook, ~ tilde, . dot below; {{a^}} gives â, {{a(}} ă, {{o+}} ơ, {{u+}} ư, {{dd}} đ.'],
          ['Telex + VNI, Telex + VNI + VIQR', 'Several styles at once, handy on a shared computer where some type Telex and others VNI.'],
          ['Microsoft layout', 'Follows the Vietnamese keyboard layout of Windows.'],
          ['VNI Bàn phím tiếng Pháp', 'VNI for French keyboards.'],
          ['Custom', 'Pick your own key for each mark.'],
        ],
        charset: 'Lotus types Unicode, the encoding every document and website uses today. To edit a document set in .VnTime, set the Output charset (Bảng mã) to TCVN3 (ABC); for VNI-Times, choose VNI Windows.',
      },
      lotus: {
        title: 'About the Lotus input method',
        lead: 'Lotus is an open-source (GPL-3.0) Vietnamese input method made by Vietnamese developers, building on the VMK input method and Bamboo’s typing engine. CaramOS takes Lotus straight from the project’s repository, so new Lotus releases reach your computer with the other updates.',
        items: [
          ['Spell checking', 'On by default. Type a word that is not Vietnamese, such as “windows”, and Lotus gives back exactly the keys you typed.'],
          ['Free mark placement', 'Put the tone mark right after the vowel or at the end of the word; Lotus moves it to the right place.'],
          ['New-style marks', 'Lotus writes oà and uý. If you prefer òa and úy, untick “Sử dụng oà, uý” (Use oà, uý) in the Lotus settings.'],
          ['Shortcuts', 'On by default. Add your own, such as {{vn}} for “Việt Nam”.'],
          ['Underlined while typing', 'CaramOS sets Lotus to the underline mode (Gạch chân): the word you are typing is underlined, then turns into plain text. For no underline, pick another mode under Mode (Chế độ).'],
          ['V and A', 'The tray shows V while you type Vietnamese and a boxed A for English. Clicking the icon switches too.'],
        ],
        link: ['The Lotus project', lotusSite],
      },
      others: {
        title: 'Typing Vietnamese on Ubuntu, Linux Mint and other distributions',
        lead: 'Linux has two input method frameworks, IBus and Fcitx5, and every Vietnamese input method runs on one of them. The four that Vietnamese users use most:',
        head: ['Input method', 'Runs on', 'Where from', 'Notes'],
        rows: [
          ['Lotus (fcitx5-lotus)', 'Fcitx5', 'The Lotus project’s own repository', 'CaramOS’s input method. The project site has install guides for Ubuntu, Debian, Fedora, Arch and NixOS.', lotusRepo],
          ['Unikey (fcitx5-unikey)', 'Fcitx5', 'Ubuntu’s archive, package fcitx5-unikey', 'Uses the Unikey engine. The IBus Bamboo page recommends switching to it.', unikeyRepo],
          ['Unikey (ibus-unikey)', 'IBus', 'Ubuntu’s archive, package ibus-unikey', 'For IBus, the input method framework of GNOME on Ubuntu.'],
          ['Bamboo (ibus-bamboo)', 'IBus', 'The project’s PPA', 'Its page says it has not been developed for a long time and may not be maintained.', bambooRepo],
        ],
        stepsTitle: 'Example: Unikey for Fcitx5 on Ubuntu 24.04 or Linux Mint 22',
        steps: [
          ['Install Fcitx5 and Unikey', 'In a terminal, run {{sudo apt install fcitx5 fcitx5-unikey fcitx5-config-qt}}.'],
          ['Start Fcitx5 at login', 'Run {{im-config -n fcitx5}}, then log out and in again.'],
          ['Add Unikey', 'Open Fcitx 5 Configuration and add Unikey to the input methods in the left column. Fcitx5 switches input methods with Ctrl+Space.'],
        ],
        note: 'We have not redone these steps on a freshly installed Ubuntu; the package names come from the Ubuntu 24.04 archive. Each input method has its own guide on its site.',
        caramos: 'Rather not set it up yourself? CaramOS is based on Linux Mint 22.3, with Lotus installed and turned on.',
        cta: 'Download CaramOS',
      },
      old: {
        title: 'Old documents typed in .VnTime or VNI-⁠Times come out garbled?',
        lead: 'Documents from the days of the TCVN3 and VNI encodings only show correctly with their old fonts. New computers do not have them, so “CỘNG HÒA XÃ HỘI” comes out as “CéNG HßA X· HéI”.',
        points: [
          'On CaramOS, since 1.5.0: right-click the file and choose Convert to Unicode (Chuyển mã sang Unicode).',
          'CaramOS writes a new file with “(Unicode)” in its name next to the old one, in Times New Roman. The old file stays as it was.',
          'Open the new file and keep typing with Lotus, like any other document.',
        ],
        image: [`${shots}/unicode-convert-150.webp`, 'Convert to Unicode done: “Công văn năm 2005 (Unicode).docx” sits next to the old file in Files'],
      },
      limits: {
        title: 'What does not work yet',
        lead: 'Two things we know are not right yet, listed here so you do not have to find them:',
        items: [
          'The input method does not run inside the CaramOS installer, so only letters without marks can be typed there. After installing and logging in, it works as usual.',
          'The Lotus settings and the Fcitx5 configuration window still have a few words in English.',
        ],
        report: ['Found a problem typing Vietnamese? Tell us', issues],
      },
      faq: {
        title: 'Questions about typing Vietnamese on Linux',
        items: [
          ['Can Linux type Vietnamese?', 'Yes. Linux has several free Vietnamese input methods, such as Lotus, Unikey (fcitx5-unikey, ibus-unikey) and Bamboo. On Ubuntu or Linux Mint you install one and turn it on. CaramOS comes with Lotus, typing Telex from the first login.'],
          ['Is there Unikey for Linux?', 'The UniKey you know is Windows software. On Linux, fcitx5-unikey and ibus-unikey use the Unikey engine, and both install from Ubuntu’s archive. CaramOS uses Lotus, which types Telex and VNI like Unikey.'],
          ['How do I switch between Vietnamese and English?', 'On CaramOS, press Ctrl+Shift. The tray shows V while you type Vietnamese and a boxed A for English. Clicking that icon switches too.'],
          ['Can I type VNI on CaramOS?', 'Yes. Open the Lotus settings, go to General (Tổng quan) and pick VNI under Input Method (Kiểu gõ). Lotus also has VIQR, Telex + VNI and the Microsoft layout.'],
          ['Why is the word I am typing underlined?', 'CaramOS sets Lotus to the underline mode: the word you are typing is underlined, then turns into plain text. Lotus has modes without the underline under Mode (Chế độ) in its settings. If an app types wrongly in a new mode, go back to the underline mode.'],
          ['Can I install Lotus on Ubuntu or Linux Mint?', 'Yes. Lotus has its own repository and install guides for Ubuntu, Debian, Fedora, Arch and NixOS on the project site.', ['How to install Lotus', `${lotusSite}#installation`]],
          ['An old document is full of garbled letters. What do I do?', 'If it was typed in .VnTime or VNI-Times: on CaramOS, right-click the file and choose Convert to Unicode. The new file has “(Unicode)” in its name; the old one stays as it was.'],
          ['Does the live session from USB type Vietnamese?', 'Yes, since 1.3.3. Only the installer itself cannot type Vietnamese marks yet.'],
        ],
      },
    },
  };
}
