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

export function typingCopy() {
  return {
    vi: {
      seo: {
        title: 'Gõ tiếng Việt trên Linux: bộ gõ Lotus có sẵn trên CaramOS',
        description: 'Cách gõ tiếng Việt trên Linux: bộ gõ cho Ubuntu, Linux Mint (Unikey, Bamboo, Lotus), Telex và VNI. Trên CaramOS, Lotus bật sẵn kiểu Telex, cài xong là gõ được.',
      },
      // The breadcrumb's name for this page (the page is not in the menu).
      navName: 'Gõ tiếng Việt',
      anchors,
      hero: {
        title: 'Gõ tiếng Việt trên Linux: trên CaramOS, cài xong là gõ được',
        // A direct answer first, for readers and search engines.
        lead: 'Muốn gõ tiếng Việt trên Linux, máy cần một khung bộ gõ (IBus hoặc Fcitx5) và một bộ gõ tiếng Việt chạy trên khung đó, như Unikey, Bamboo hay Lotus. Trên Ubuntu hay Linux Mint, bạn thường phải tự cài và bật bộ gõ. CaramOS cài sẵn Fcitx5 và bộ gõ Lotus, bật kiểu Telex, nên vừa cài xong là gõ được tiếng Việt.',
        cta: 'Tải CaramOS',
        link: 'Gõ kiểu VNI thì đổi ở đâu?',
        image: [`${shots}/go-tieng-viet-150.webp`, 'Gõ tiếng Việt kiểu Telex trong trình soạn thảo ngay sau khi cài CaramOS 1.5.2; khay hệ thống hiện chữ V'],
        caption: 'Gõ Telex trong trình soạn thảo ngay sau khi cài CaramOS 1.5.2. Chữ V ở khay hệ thống cho biết đang gõ tiếng Việt.',
        facts: [
          ['Bộ gõ', 'Fcitx5 và Lotus, bật sẵn trên cả bản Cinnamon và bản Xfce'],
          ['Kiểu gõ', 'Telex có sẵn; VNI, VIQR chọn trong Cài đặt Lotus'],
          ['Chuyển Việt, Anh', 'bấm Ctrl+Shift; khay hệ thống hiện V hoặc A'],
        ],
      },
      caramos: {
        title: 'Gõ tiếng Việt trên CaramOS',
        lead: 'Bạn không phải cài bộ gõ, không phải gõ lệnh, không phải đăng xuất rồi đăng nhập lại. Mở một ô gõ chữ là gõ.',
        steps: [
          ['Mở ô gõ chữ bất kỳ', 'Trình soạn thảo, trình duyệt, bộ văn phòng hay ô tìm kiếm của menu Start.'],
          ['Gõ kiểu Telex', 'Gõ {{tieengs Vieetj}} ra “tiếng Việt”, gõ {{dd}} ra “đ”.'],
          ['Cần gõ tiếng Anh thì bấm Ctrl+Shift', 'Khay hệ thống đổi từ chữ V sang chữ A trong ô vuông. Bấm Ctrl+Shift lần nữa để quay lại tiếng Việt.'],
        ],
        alsoTitle: 'CaramOS đặt sẵn cho bạn',
        also: [
          'Mỗi lần đăng nhập, bộ gõ tự chạy và bắt đầu ở tiếng Việt (chữ V).',
          'Chạy thử CaramOS từ USB, chưa cài vào máy, cũng gõ được tiếng Việt.',
          'Kiểu gõ, chế độ, kiểm tra chính tả hay phím tắt bạn chọn trong Lotus được giữ qua các lần đăng nhập.',
          'Ô mật khẩu không nhận bộ gõ, nên đang bật tiếng Việt mà gõ mật khẩu thì vẫn đúng chữ bạn gõ và chữ không hiện ra.',
          'Ứng dụng GTK, Qt và ứng dụng cài từ Flathub gõ được tiếng Việt như thường.',
          'Giờ Việt Nam và cách ghi ngày tháng của Việt Nam cũng đặt sẵn.',
        ],
      },
      change: {
        title: 'Đổi kiểu gõ: Telex, VNI hay VIQR',
        lead: 'Quen gõ VNI trên Unikey thì đổi trong Cài đặt Lotus, ba bước:',
        steps: [
          ['Mở Cài đặt Lotus', 'Mở menu Start, gõ “Lotus” rồi mở phần cài đặt của Lotus.'],
          ['Vào mục Tổng quan', 'Chọn kiểu bạn quen ở ô Kiểu gõ.'],
          ['Gõ thử', 'Lotus giữ kiểu bạn chọn cho những lần đăng nhập sau.'],
        ],
        tableTitle: 'Các kiểu gõ của Lotus',
        head: ['Kiểu gõ', 'Gõ thế nào'],
        rows: [
          ['Telex', 'Gõ chữ cái để thêm dấu: s sắc, f huyền, r hỏi, x ngã, j nặng; {{aa}} ra â, {{aw}} ra ă, {{ow}} ra ơ, {{uw}} ra ư, {{dd}} ra đ. CaramOS chọn sẵn kiểu này.'],
          ['VNI', 'Gõ số: 1 sắc, 2 huyền, 3 hỏi, 4 ngã, 5 nặng; {{a6}} ra â, {{a8}} ra ă, {{o7}} ra ơ, {{u7}} ra ư, {{d9}} ra đ.'],
          ['VIQR', 'Gõ ký hiệu: \' sắc, ` huyền, ? hỏi, ~ ngã, . nặng; {{a^}} ra â, {{a(}} ra ă, {{o+}} ra ơ, {{u+}} ra ư, {{dd}} ra đ.'],
          ['Telex + VNI, Telex + VNI + VIQR', 'Gõ trộn các kiểu trên, ví dụ khi trong nhà có người quen Telex, có người quen VNI.'],
          ['Microsoft layout', 'Kiểu bàn phím tiếng Việt của Windows.'],
          ['VNI Bàn phím tiếng Pháp', 'Kiểu VNI cho bàn phím kiểu Pháp.'],
          ['Custom', 'Tự gán phím cho từng dấu.'],
        ],
        charset: 'Chữ gõ ra là Unicode, hợp với mọi văn bản và trang web bây giờ. Cần gõ vào văn bản dùng phông cũ thì đổi ô Bảng mã sang TCVN3 (ABC), VNI Windows, VISCII hay Windows 1258.',
      },
      lotus: {
        title: 'Bộ gõ Lotus có gì',
        lead: 'Lotus là bộ gõ tiếng Việt mã nguồn mở (GPL-3.0) cho Fcitx5, do một nhóm người Việt làm, phát triển từ bộ gõ VMK và lõi gõ của Bamboo. CaramOS cài Lotus từ kho phần mềm của chính dự án, nên máy nhận bản Lotus mới cùng các bản cập nhật khác.',
        items: [
          ['Kiểm tra chính tả', 'Bật sẵn. Gõ một từ không phải tiếng Việt như “windows”, Lotus trả lại đúng các phím đã gõ thay vì thêm dấu vào giữa từ.'],
          ['Bỏ dấu tự do', 'Gõ dấu thanh ngay sau nguyên âm hay ở cuối từ đều được; Lotus tự đặt dấu vào đúng chỗ.'],
          ['Dấu kiểu mới', 'Lotus đặt dấu kiểu oà, uý. Quen kiểu òa, úy thì bỏ chọn ô “Sử dụng oà, uý” trong Cài đặt Lotus.'],
          ['Gõ tắt', 'Bật sẵn. Bạn tự thêm từ gõ tắt vào bảng, ví dụ {{vn}} thành “Việt Nam”.'],
          ['Chế độ Gạch chân', 'CaramOS để Lotus ở chế độ Gạch chân: chữ đang gõ có gạch chân cho tới khi gõ xong từ. Lotus có thêm các chế độ không gạch chân ở ô Chế độ.'],
          ['Biểu tượng V và A', 'Khay hệ thống hiện chữ V khi gõ tiếng Việt, chữ A trong ô vuông khi gõ tiếng Anh. Bấm vào biểu tượng cũng chuyển được.'],
        ],
        link: ['Trang dự án Lotus', lotusSite],
      },
      others: {
        title: 'Gõ tiếng Việt trên Ubuntu, Linux Mint và các bản Linux khác',
        lead: 'Trên các bản Linux khác, bạn chọn một bộ gõ rồi cài. Bốn bộ gõ người Việt hay dùng:',
        head: ['Bộ gõ', 'Chạy trên', 'Cài từ đâu', 'Ghi chú'],
        rows: [
          ['Lotus (fcitx5-lotus)', 'Fcitx5', 'Kho phần mềm riêng của dự án Lotus', 'Bộ gõ CaramOS dùng. Trang dự án có hướng dẫn cài cho Ubuntu, Debian, Fedora, Arch và NixOS.', lotusRepo],
          ['Unikey (fcitx5-unikey)', 'Fcitx5', 'Kho phần mềm của Ubuntu, gói fcitx5-unikey', 'Dùng lõi gõ của Unikey. Trang IBus Bamboo khuyên dùng bộ gõ này thay thế.', unikeyRepo],
          ['Unikey (ibus-unikey)', 'IBus', 'Kho phần mềm của Ubuntu, gói ibus-unikey', 'Dùng với IBus, khung bộ gõ của GNOME trên Ubuntu.'],
          ['Bamboo (ibus-bamboo)', 'IBus', 'PPA của dự án', 'Trang dự án ghi đã lâu không được phát triển và có thể không được duy trì nữa.', bambooRepo],
        ],
        stepsTitle: 'Ví dụ: cài Unikey cho Fcitx5 trên Ubuntu 24.04 hay Linux Mint 22',
        steps: [
          ['Cài Fcitx5 và Unikey', 'Mở Terminal, chạy {{sudo apt install fcitx5 fcitx5-unikey fcitx5-config-qt}}.'],
          ['Cho Fcitx5 chạy khi đăng nhập', 'Chạy {{im-config -n fcitx5}}, rồi đăng xuất và đăng nhập lại.'],
          ['Thêm Unikey', 'Mở Fcitx 5 Configuration, thêm Unikey vào danh sách bộ gõ bên trái. Phím chuyển bộ gõ mặc định của Fcitx5 là Ctrl+Space.'],
        ],
        note: 'Bọn mình chưa làm lại từng bước này trên một máy Ubuntu mới cài; tên gói lấy từ kho phần mềm của Ubuntu 24.04. Mỗi bộ gõ có hướng dẫn riêng trên trang của nó.',
        caramos: 'Không muốn tự cài? CaramOS dựa trên Linux Mint 22.3 và Ubuntu 24.04, có sẵn Lotus và đặt sẵn mọi thứ ở trên.',
        cta: 'Tải CaramOS',
      },
      old: {
        title: 'Văn bản cũ gõ bằng .VnTime, VNI-\u2060Times hiện chữ lỗi?',
        lead: 'Văn bản gõ từ thời bảng mã TCVN3 hay VNI cần đúng phông cũ mới hiện đúng chữ. Máy mới không có phông đó, nên chữ hiện thành ký tự lạ.',
        points: [
          'Trên CaramOS, từ bản 1.5.0: bấm chuột phải vào tệp, chọn Chuyển mã sang Unicode.',
          'CaramOS ghi ra một tệp mới có “(Unicode)” trong tên, nằm ngay bên cạnh và dùng phông Times New Roman. Tệp cũ giữ nguyên.',
          'Gõ tiếp vào tệp mới bằng Lotus như mọi văn bản khác.',
        ],
        image: [`${shots}/unicode-convert-150.webp`, 'Chuyển mã sang Unicode xong: tệp “Công văn năm 2005 (Unicode).docx” nằm cạnh tệp cũ trong Tệp'],
      },
      limits: {
        title: 'Chỗ còn hạn chế',
        lead: 'Những chỗ bọn mình biết là chưa ổn, để bạn khỏi mất công tìm:',
        items: [
          'Trong trình cài đặt CaramOS, bộ gõ chưa chạy, nên chỉ gõ được chữ không dấu. Cài xong và đăng nhập thì bộ gõ chạy bình thường.',
          'Một số chữ trong Cài đặt Lotus và cửa sổ cấu hình Fcitx5 còn bằng tiếng Anh.',
        ],
        report: ['Gặp lỗi gõ tiếng Việt? Báo cho bọn mình', 'https://github.com/VN-Linux-Family/CaramOS/issues'],
      },
      faq: {
        title: 'Hỏi đáp về gõ tiếng Việt trên Linux',
        items: [
          ['Linux có gõ tiếng Việt được không?', 'Được. Linux có nhiều bộ gõ tiếng Việt miễn phí như Lotus, Unikey (fcitx5-unikey, ibus-unikey) và Bamboo. Trên Ubuntu hay Linux Mint, bạn cài một bộ gõ rồi bật nó lên. Trên CaramOS, bộ gõ Lotus có sẵn và bật kiểu Telex ngay sau khi cài.'],
          ['Có Unikey cho Linux không?', 'UniKey bạn quen dùng là phần mềm cho Windows. Trên Linux có fcitx5-unikey và ibus-unikey dùng lõi gõ của Unikey, đều có trong kho phần mềm của Ubuntu. CaramOS dùng Lotus, gõ Telex và VNI giống Unikey.'],
          ['Chuyển giữa tiếng Việt và tiếng Anh thế nào?', 'Trên CaramOS, bấm Ctrl+Shift. Khay hệ thống hiện chữ V khi đang gõ tiếng Việt và chữ A trong ô vuông khi gõ tiếng Anh; bấm vào biểu tượng đó cũng chuyển được.'],
          ['Gõ kiểu VNI trên CaramOS được không?', 'Được. Mở Cài đặt Lotus, vào mục Tổng quan, chọn VNI ở ô Kiểu gõ. Lotus còn có VIQR, Telex + VNI và kiểu bàn phím Microsoft.'],
          ['Sao chữ đang gõ có gạch chân?', 'CaramOS để Lotus ở chế độ Gạch chân: chữ đang gõ có gạch chân cho tới khi bạn gõ xong từ, rồi thành chữ thường. Lotus có thêm các chế độ không gạch chân ở ô Chế độ trong Cài đặt Lotus; nếu một ứng dụng gõ sai ở chế độ mới thì quay lại Gạch chân.'],
          ['Máy đang dùng Ubuntu hay Linux Mint có cài Lotus được không?', 'Được. Lotus có kho phần mềm riêng và hướng dẫn cài cho Ubuntu, Debian, Fedora, Arch và NixOS trên trang của dự án.', ['Hướng dẫn cài Lotus', `${lotusSite}#installation`]],
          ['Mở văn bản cũ thấy chữ lỗi thì làm sao?', 'Văn bản gõ bằng phông .VnTime hay VNI-Times: trên CaramOS, bấm chuột phải vào tệp, chọn Chuyển mã sang Unicode. Tệp mới có “(Unicode)” trong tên, tệp cũ giữ nguyên.'],
          ['Gõ tiếng Việt khi chạy thử từ USB được không?', 'Được. Từ bản 1.3.3, khi chạy thử CaramOS từ USB, bộ gõ Lotus cũng tự chạy. Riêng trong trình cài đặt thì chưa gõ được tiếng Việt có dấu.'],
        ],
      },
    },
    en: {
      seo: {
        title: 'Vietnamese typing on Linux: Lotus comes ready on CaramOS',
        description: 'How to type Vietnamese on Linux: input methods for Ubuntu and Linux Mint (Unikey, Bamboo, Lotus), Telex and VNI. On CaramOS, Lotus types Telex right after install.',
      },
      navName: 'Vietnamese typing',
      anchors,
      hero: {
        title: 'Vietnamese typing on Linux: on CaramOS it works right after install',
        lead: 'To type Vietnamese on Linux, a computer needs an input method framework (IBus or Fcitx5) and a Vietnamese input method on top of it, such as Unikey, Bamboo or Lotus. On Ubuntu or Linux Mint you usually install and turn one on yourself. CaramOS comes with Fcitx5 and the Lotus input method set to Telex, so Vietnamese typing works as soon as it is installed.',
        cta: 'Download CaramOS',
        link: 'Where do I switch to VNI?',
        image: [`${shots}/go-tieng-viet-150.webp`, 'Typing Vietnamese with Telex in the text editor right after installing CaramOS 1.5.2; the tray shows V'],
        caption: 'Telex in the text editor right after installing CaramOS 1.5.2. The V in the tray means Vietnamese typing is on.',
        facts: [
          ['Input method', 'Fcitx5 and Lotus, on in both the Cinnamon and the Xfce edition'],
          ['Typing styles', 'Telex out of the box; VNI and VIQR in the Lotus settings'],
          ['Vietnamese or English', 'press Ctrl+Shift; the tray shows V or A'],
        ],
      },
      caramos: {
        title: 'Typing Vietnamese on CaramOS',
        lead: 'No input method to install, no command to type, no logging out and in again. Open a text box and type.',
        steps: [
          ['Open any text box', 'The text editor, a browser, an office suite or the Start menu’s search.'],
          ['Type Telex', '{{tieengs Vieetj}} gives “tiếng Việt”, {{dd}} gives “đ”.'],
          ['Need English? Press Ctrl+Shift', 'The tray changes from V to a boxed A. Press Ctrl+Shift again to go back to Vietnamese.'],
        ],
        alsoTitle: 'Already set up for you',
        also: [
          'The input method starts at every login, typing Vietnamese (V).',
          'Vietnamese typing works in the live session from USB too, before installing.',
          'The typing style, mode, spell checking and shortcuts you choose in Lotus are kept across logins.',
          'Password fields bypass the input method, so a password typed with Vietnamese on stays exactly as typed, and hidden.',
          'GTK and Qt apps, and apps installed from Flathub, type Vietnamese as usual.',
          'Vietnam’s time zone and date formats are set too.',
        ],
      },
      change: {
        title: 'Switching between Telex, VNI and VIQR',
        lead: 'Used to VNI in Unikey? Switch in the Lotus settings, in three steps:',
        steps: [
          ['Open the Lotus settings', 'Open the Start menu, type “Lotus” and open the Lotus settings (Cài đặt Lotus).'],
          ['Go to General (Tổng quan)', 'Pick your style under Input Method (Kiểu gõ).'],
          ['Try it', 'Lotus keeps the style you chose for the next logins.'],
        ],
        tableTitle: 'Lotus’s typing styles',
        head: ['Style', 'How it types'],
        rows: [
          ['Telex', 'Letters add the marks: s acute, f grave, r hook, x tilde, j dot below; {{aa}} gives â, {{aw}} ă, {{ow}} ơ, {{uw}} ư, {{dd}} đ. CaramOS’s default.'],
          ['VNI', 'Digits add the marks: 1 acute, 2 grave, 3 hook, 4 tilde, 5 dot below; {{a6}} gives â, {{a8}} ă, {{o7}} ơ, {{u7}} ư, {{d9}} đ.'],
          ['VIQR', 'Symbols add the marks: \' acute, ` grave, ? hook, ~ tilde, . dot below; {{a^}} gives â, {{a(}} ă, {{o+}} ơ, {{u+}} ư, {{dd}} đ.'],
          ['Telex + VNI, Telex + VNI + VIQR', 'Mix the styles above, for a home where some type Telex and others VNI.'],
          ['Microsoft layout', 'The Vietnamese keyboard layout of Windows.'],
          ['VNI Bàn phím tiếng Pháp', 'VNI for French keyboards.'],
          ['Custom', 'Assign your own key to each mark.'],
        ],
        charset: 'Lotus types Unicode, which every document and website uses today. To type into a document with an old font, set the Output charset (Bảng mã) to TCVN3 (ABC), VNI Windows, VISCII or Windows 1258.',
      },
      lotus: {
        title: 'What the Lotus input method does',
        lead: 'Lotus is an open-source (GPL-3.0) Vietnamese input method for Fcitx5, made by a group of Vietnamese developers, forked from the VMK input method with an engine ported from Bamboo. CaramOS installs Lotus from the project’s own repository, so new Lotus releases arrive with the other updates.',
        items: [
          ['Spell checking', 'On by default. Type a word that is not Vietnamese, such as “windows”, and Lotus gives back exactly the keys you typed instead of adding marks in the middle.'],
          ['Free mark placement', 'Type the tone mark right after the vowel or at the end of the word; Lotus puts it in the right place.'],
          ['New-style marks', 'Lotus writes oà and uý. If you prefer òa and úy, untick “Sử dụng oà, uý” (Use oà, uý) in the Lotus settings.'],
          ['Shortcuts', 'On by default. Add your own, such as {{vn}} for “Việt Nam”.'],
          ['Underline mode', 'CaramOS sets Lotus to the underline mode (Gạch chân, “Preedit”): the word you are typing is underlined until it is done. Lotus has modes without the underline under Mode (Chế độ).'],
          ['The V and A icon', 'The tray shows V while you type Vietnamese and a boxed A for English. Clicking it switches too.'],
        ],
        link: ['The Lotus project', lotusSite],
      },
      others: {
        title: 'Typing Vietnamese on Ubuntu, Linux Mint and other distributions',
        lead: 'On other distributions you pick an input method and install it. The four that Vietnamese users use most:',
        head: ['Input method', 'Runs on', 'Where from', 'Notes'],
        rows: [
          ['Lotus (fcitx5-lotus)', 'Fcitx5', 'The Lotus project’s own repository', 'The one CaramOS uses. The project site has install guides for Ubuntu, Debian, Fedora, Arch and NixOS.', lotusRepo],
          ['Unikey (fcitx5-unikey)', 'Fcitx5', 'Ubuntu’s archive, package fcitx5-unikey', 'Uses the Unikey engine. The IBus Bamboo page recommends it instead.', unikeyRepo],
          ['Unikey (ibus-unikey)', 'IBus', 'Ubuntu’s archive, package ibus-unikey', 'For IBus, the input method framework of GNOME on Ubuntu.'],
          ['Bamboo (ibus-bamboo)', 'IBus', 'The project’s PPA', 'Its page says the project has stalled for a long time and may not be maintained.', bambooRepo],
        ],
        stepsTitle: 'Example: Unikey for Fcitx5 on Ubuntu 24.04 or Linux Mint 22',
        steps: [
          ['Install Fcitx5 and Unikey', 'In a terminal, run {{sudo apt install fcitx5 fcitx5-unikey fcitx5-config-qt}}.'],
          ['Start Fcitx5 at login', 'Run {{im-config -n fcitx5}}, then log out and in again.'],
          ['Add Unikey', 'Open Fcitx 5 Configuration and add Unikey to the input methods on the left. Fcitx5 switches input methods with Ctrl+Space by default.'],
        ],
        note: 'We have not redone these steps on a freshly installed Ubuntu; the package names come from the Ubuntu 24.04 archive. Each input method has its own guide on its site.',
        caramos: 'Rather not set it up yourself? CaramOS is based on Linux Mint 22.3 and Ubuntu 24.04, with Lotus and all of the above ready.',
        cta: 'Download CaramOS',
      },
      old: {
        title: 'Old documents typed in .VnTime or VNI-\u2060Times look garbled?',
        lead: 'Documents from the days of the TCVN3 and VNI encodings need their old fonts to show the right letters. New computers do not have those fonts, so the text turns into odd characters.',
        points: [
          'On CaramOS, since 1.5.0: right-click the file and choose Convert to Unicode (Chuyển mã sang Unicode).',
          'CaramOS writes a new file with “(Unicode)” in its name next to the old one, in Times New Roman. The old file stays as it was.',
          'Keep typing in the new file with Lotus, like any other document.',
        ],
        image: [`${shots}/unicode-convert-150.webp`, 'Convert to Unicode done: “Công văn năm 2005 (Unicode).docx” sits next to the old file in Files'],
      },
      limits: {
        title: 'What does not work yet',
        lead: 'What we know is not right yet, so you do not have to find out:',
        items: [
          'The input method does not run inside the CaramOS installer, so only letters without marks can be typed there. After installing and logging in, it works as usual.',
          'Some words in the Lotus settings and in the Fcitx5 configuration window are still in English.',
        ],
        report: ['Found a typing bug? Tell us', 'https://github.com/VN-Linux-Family/CaramOS/issues'],
      },
      faq: {
        title: 'Questions about typing Vietnamese on Linux',
        items: [
          ['Can Linux type Vietnamese?', 'Yes. Linux has several free Vietnamese input methods, such as Lotus, Unikey (fcitx5-unikey, ibus-unikey) and Bamboo. On Ubuntu or Linux Mint you install one and turn it on. On CaramOS, the Lotus input method is there and types Telex right after install.'],
          ['Is there Unikey for Linux?', 'The UniKey you know is Windows software. On Linux, fcitx5-unikey and ibus-unikey use the Unikey engine, and both are in Ubuntu’s archive. CaramOS uses Lotus, which types Telex and VNI like Unikey.'],
          ['How do I switch between Vietnamese and English?', 'On CaramOS, press Ctrl+Shift. The tray shows V while you type Vietnamese and a boxed A for English; clicking that icon switches too.'],
          ['Can I type VNI on CaramOS?', 'Yes. Open the Lotus settings, go to General (Tổng quan) and pick VNI under Input Method (Kiểu gõ). Lotus also has VIQR, Telex + VNI and the Microsoft layout.'],
          ['Why is the word I am typing underlined?', 'CaramOS sets Lotus to the underline mode: the word you are typing is underlined until it is done, then it turns into plain text. Lotus has modes without the underline under Mode (Chế độ) in its settings; if an app types wrongly in a new mode, go back to the underline mode.'],
          ['Can I install Lotus on Ubuntu or Linux Mint?', 'Yes. Lotus has its own repository and install guides for Ubuntu, Debian, Fedora, Arch and NixOS on the project site.', ['How to install Lotus', `${lotusSite}#installation`]],
          ['An old document shows garbled letters. What do I do?', 'Documents typed in .VnTime or VNI-Times: on CaramOS, right-click the file and choose Convert to Unicode. The new file has “(Unicode)” in its name; the old one stays as it was.'],
          ['Does Vietnamese typing work in the live session from USB?', 'Yes. Since 1.3.3 the Lotus input method starts in the live session from USB too. Only the installer itself cannot type Vietnamese marks yet.'],
        ],
      },
    },
  };
}
