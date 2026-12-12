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
        description: 'Gõ tiếng Việt trên Linux dùng bộ gõ nào, cài trên Ubuntu, Linux Mint ra sao? Với CaramOS thì khỏi cài: bộ gõ Lotus có sẵn, gõ Telex hay VNI đều được.',
      },
      // The breadcrumb's name for this page (the page is not in the menu).
      navName: 'Gõ tiếng Việt',
      anchors,
      // Vietnamese is the source text, written in Vietnamese first; the English below follows it.
      hero: {
        pain: 'Cài Linux xong lại đi tìm bộ gõ tiếng Việt',
        title: 'Gõ tiếng Việt trên Linux: với CaramOS, bật máy lên là gõ được',
        lead: 'Cài Ubuntu hay Linux Mint xong, muốn gõ tiếng Việt có dấu thì thường phải tự đi tìm bộ gõ, cài vào rồi bật lên. CaramOS cài sẵn bộ gõ Lotus cho bạn: đăng nhập vào là gõ Telex được ngay, y như máy Windows bật sẵn Unikey. Ai quen VNI thì đổi trong Cài đặt Lotus.',
        cta: 'Tải CaramOS',
        link: 'Quen gõ VNI? Xem cách đổi',
        image: [`${shots}/go-tieng-viet-150.webp`, 'Gõ tiếng Việt kiểu Telex trong trình soạn thảo ngay sau khi cài CaramOS 1.5.2; khay hệ thống hiện chữ V'],
        caption: 'Gõ Telex trong trình soạn thảo ngay sau khi cài CaramOS 1.5.2. Chữ V ở góc phải thanh tác vụ báo bạn đang gõ tiếng Việt.',
        facts: [
          ['Bộ gõ', 'Lotus (chạy trên Fcitx5), có sẵn ở cả bản Cinnamon lẫn Xfce'],
          ['Kiểu gõ', 'mặc định Telex, đổi sang VNI hay VIQR trong Cài đặt Lotus'],
          ['Gõ tiếng Anh', 'bấm Ctrl+Shift, chữ V ở thanh tác vụ đổi thành chữ A'],
        ],
      },
      caramos: {
        title: 'Gõ tiếng Việt trên CaramOS',
        lead: 'Không phải cài thêm gì, cứ thế mà gõ:',
        steps: [
          ['Mở chỗ cần gõ', 'Trình soạn thảo, trình duyệt, hay ô tìm kiếm trong menu Start.'],
          ['Gõ kiểu Telex', 'Gõ {{tieengs Vieetj}} ra “tiếng Việt”, gõ {{dd}} ra “đ”.'],
          ['Cần gõ tiếng Anh thì bấm Ctrl+Shift', 'Chữ V ở thanh tác vụ đổi thành chữ A. Bấm Ctrl+Shift lần nữa là về lại tiếng Việt.'],
        ],
        alsoTitle: 'Những thứ CaramOS đã chỉnh sẵn',
        also: [
          'Mỗi lần đăng nhập, bộ gõ tự bật và để sẵn tiếng Việt.',
          'Chạy thử từ USB, chưa cài vào máy, cũng đã gõ được tiếng Việt.',
          'Chỉnh gì trong Lotus (kiểu gõ, kiểm tra chính tả, phím tắt) thì tắt máy bật lại vẫn giữ nguyên.',
          'Gõ mật khẩu không sợ bị thêm dấu: đang bật tiếng Việt mà gõ “bans” thì mật khẩu vẫn là “bans”, không thành “bán”. Mật khẩu cũng không hiện ra khi gõ.',
          'Ứng dụng cài từ Flathub cũng gõ tiếng Việt bình thường, không phải chỉnh gì.',
        ],
      },
      change: {
        title: 'Đổi kiểu gõ: Telex, VNI hay VIQR',
        lead: 'Quen gõ VNI từ hồi dùng Unikey? Đổi trong Cài đặt Lotus:',
        steps: [
          ['Mở Cài đặt Lotus', 'Bấm menu Start, gõ “Lotus”, chọn mục cài đặt của Lotus.'],
          ['Vào mục Tổng quan', 'Chọn kiểu bạn quen ở ô Kiểu gõ.'],
          ['Gõ thử', 'Lần sau bật máy vẫn là kiểu bạn đã chọn.'],
        ],
        tableTitle: 'Lotus có những kiểu gõ nào',
        head: ['Kiểu gõ', 'Gõ thế nào'],
        rows: [
          ['Telex', 'Thêm dấu bằng chữ cái: s sắc, f huyền, r hỏi, x ngã, j nặng; {{aa}} ra â, {{aw}} ra ă, {{ow}} ra ơ, {{uw}} ra ư, {{dd}} ra đ. CaramOS để sẵn kiểu này.'],
          ['VNI', 'Thêm dấu bằng số: 1 sắc, 2 huyền, 3 hỏi, 4 ngã, 5 nặng; {{a6}} ra â, {{a8}} ra ă, {{o7}} ra ơ, {{u7}} ra ư, {{d9}} ra đ.'],
          ['VIQR', 'Thêm dấu bằng ký hiệu: \' sắc, ` huyền, ? hỏi, ~ ngã, . nặng; {{a^}} ra â, {{a(}} ra ă, {{o+}} ra ơ, {{u+}} ra ư, {{dd}} ra đ.'],
          ['Telex + VNI, Telex + VNI + VIQR', 'Gõ lẫn được nhiều kiểu. Hợp với máy cả nhà dùng chung, người gõ Telex, người gõ VNI.'],
          ['Microsoft layout', 'Giống bàn phím tiếng Việt của Windows.'],
          ['VNI Bàn phím tiếng Pháp', 'Kiểu VNI dành cho bàn phím tiếng Pháp.'],
          ['Custom', 'Tự đặt phím cho từng dấu.'],
        ],
        charset: 'Mặc định Lotus gõ ra Unicode, bảng mã chuẩn hiện nay. Muốn sửa văn bản cũ soạn bằng phông .VnTime thì đổi ô Bảng mã sang TCVN3 (ABC), còn phông VNI-Times thì chọn VNI Windows.',
      },
      lotus: {
        title: 'Về bộ gõ Lotus',
        lead: 'Lotus là bộ gõ tiếng Việt mã nguồn mở (GPL-3.0) do các bạn lập trình viên Việt Nam làm, phát triển tiếp từ bộ gõ VMK và lõi gõ của Bamboo. CaramOS cài Lotus từ kho phần mềm của chính dự án, nên Lotus có bản mới là bạn thấy trong Trình quản lý cập nhật như mọi bản cập nhật khác.',
        items: [
          ['Kiểm tra chính tả', 'Bật sẵn. Gõ từ tiếng Anh như “windows” thì Lotus để nguyên, không chèn dấu vào.'],
          ['Bỏ dấu tự do', 'Gõ dấu ngay sau nguyên âm hay để cuối từ đều được, Lotus tự đặt dấu vào đúng chỗ.'],
          ['Dấu kiểu mới', 'Mặc định Lotus đặt dấu kiểu mới: oà, uý. Quen kiểu cũ òa, úy thì tắt ô “Sử dụng oà, uý” trong Cài đặt Lotus.'],
          ['Gõ tắt', 'Tự thêm từ gõ tắt, ví dụ gõ {{vn}} ra “Việt Nam”.'],
          ['Gạch chân chữ đang gõ', 'CaramOS để Lotus ở chế độ Gạch chân: chữ đang gõ có gạch chân, gõ xong từ thì hết. Không thích gạch chân thì chọn chế độ khác ở ô Chế độ.'],
          ['Chữ V, chữ A', 'Chữ V ở thanh tác vụ là đang gõ tiếng Việt, chữ A trong ô vuông là tiếng Anh. Bấm vào đó cũng chuyển được.'],
        ],
        link: ['Trang dự án Lotus', lotusSite],
      },
      others: {
        title: 'Gõ tiếng Việt trên Ubuntu, Linux Mint và các bản Linux khác',
        lead: 'Linux có hai khung bộ gõ là IBus và Fcitx5, bộ gõ tiếng Việt nào cũng chạy trên một trong hai. Người Việt hay dùng bốn bộ gõ sau:',
        head: ['Bộ gõ', 'Chạy trên', 'Cài từ đâu', 'Ghi chú'],
        rows: [
          ['Lotus (fcitx5-lotus)', 'Fcitx5', 'Kho phần mềm riêng của dự án Lotus', 'Bộ gõ CaramOS dùng. Trang dự án có hướng dẫn cài cho Ubuntu, Debian, Fedora, Arch, NixOS.', lotusRepo],
          ['Unikey (fcitx5-unikey)', 'Fcitx5', 'Kho phần mềm của Ubuntu, gói fcitx5-unikey', 'Dùng lõi gõ của Unikey. Chính trang IBus Bamboo khuyên chuyển sang bộ gõ này.', unikeyRepo],
          ['Unikey (ibus-unikey)', 'IBus', 'Kho phần mềm của Ubuntu, gói ibus-unikey', 'Chạy trên IBus, khung bộ gõ mặc định của Ubuntu.'],
          ['Bamboo (ibus-bamboo)', 'IBus', 'PPA của dự án', 'Trang dự án ghi đã đình trệ khá lâu, có thể sẽ không ai bảo trì nữa.', bambooRepo],
        ],
        stepsTitle: 'Ví dụ: cài Unikey cho Fcitx5 trên Ubuntu 24.04, Linux Mint 22',
        steps: [
          ['Cài Fcitx5 và Unikey', 'Mở Terminal, chạy lệnh {{sudo apt install fcitx5 fcitx5-unikey fcitx5-config-qt}}.'],
          ['Cho Fcitx5 tự chạy khi đăng nhập', 'Chạy {{im-config -n fcitx5}}, xong đăng xuất rồi đăng nhập lại.'],
          ['Thêm Unikey', 'Mở Fcitx 5 Configuration, thêm Unikey vào danh sách bộ gõ ở cột trái. Muốn chuyển bộ gõ thì bấm Ctrl+Space.'],
        ],
        note: 'Bọn mình chưa thử lại các bước này trên máy Ubuntu mới cài, tên gói lấy theo kho phần mềm Ubuntu 24.04. Bộ gõ nào cũng có hướng dẫn riêng trên trang của nó.',
        caramos: 'Ngại tự cài? CaramOS dựa trên Linux Mint 22.3 và đã cài sẵn Lotus.',
        cta: 'Tải CaramOS',
      },
      old: {
        title: 'Văn bản cũ gõ bằng .VnTime, VNI-⁠Times bị lỗi chữ?',
        lead: 'Văn bản soạn từ thời còn dùng bảng mã TCVN3 hay VNI phải có đúng phông cũ mới hiện đúng chữ. Máy mới không có phông đó, nên “CỘNG HÒA XÃ HỘI” biến thành “CéNG HßA X· HéI”.',
        points: [
          'Trên CaramOS (từ bản 1.5.0), bấm chuột phải vào tệp, chọn Chuyển mã sang Unicode.',
          'CaramOS tạo một tệp mới ngay cạnh tệp cũ, tên có thêm “(Unicode)”, dùng phông Times New Roman. Tệp cũ để nguyên.',
          'Mở tệp mới ra là gõ tiếp bằng Lotus như bình thường.',
        ],
        image: [`${shots}/unicode-convert-150.webp`, 'Chuyển mã sang Unicode xong: tệp “Công văn năm 2005 (Unicode).docx” nằm cạnh tệp cũ trong Tệp'],
      },
      limits: {
        title: 'Những chỗ chưa ổn',
        lead: 'Còn hai chỗ chưa ổn, bọn mình nói trước để bạn khỏi bất ngờ:',
        items: [
          'Trong lúc cài CaramOS, bộ gõ chưa chạy nên chỉ gõ được chữ không dấu. Cài xong, đăng nhập vào là gõ bình thường.',
          'Cài đặt Lotus và cửa sổ cấu hình Fcitx5 còn sót vài chữ tiếng Anh.',
        ],
        report: ['Gõ tiếng Việt bị lỗi? Báo cho bọn mình', issues],
      },
      faq: {
        title: 'Hỏi đáp về gõ tiếng Việt trên Linux',
        items: [
          ['Linux có gõ tiếng Việt được không?', 'Được. Linux có nhiều bộ gõ tiếng Việt miễn phí như Lotus, Unikey (fcitx5-unikey, ibus-unikey) hay Bamboo. Dùng Ubuntu, Linux Mint thì bạn tự cài một bộ gõ rồi bật lên. Dùng CaramOS thì khỏi cài: bộ gõ Lotus có sẵn, bật máy lên là gõ Telex được.'],
          ['Có Unikey cho Linux không?', 'UniKey bạn quen dùng là phần mềm chạy trên Windows. Trên Linux có fcitx5-unikey và ibus-unikey dùng lõi gõ của Unikey, cài từ kho phần mềm của Ubuntu. CaramOS thì dùng Lotus, gõ Telex hay VNI cũng như Unikey.'],
          ['Chuyển qua lại giữa tiếng Việt và tiếng Anh thế nào?', 'Trên CaramOS, bấm Ctrl+Shift. Chữ V ở thanh tác vụ là đang gõ tiếng Việt, chữ A trong ô vuông là tiếng Anh. Bấm vào chữ đó cũng chuyển được.'],
          ['Gõ kiểu VNI trên CaramOS được không?', 'Được. Mở Cài đặt Lotus, vào mục Tổng quan, chọn VNI ở ô Kiểu gõ. Ngoài ra còn VIQR, Telex + VNI và kiểu bàn phím Microsoft.'],
          ['Sao chữ đang gõ lại có gạch chân?', 'Vì CaramOS để Lotus ở chế độ Gạch chân: chữ đang gõ có gạch chân, gõ xong từ thì hết. Lotus còn mấy chế độ không gạch chân ở ô Chế độ trong Cài đặt Lotus. Ứng dụng nào gõ bị lỗi ở chế độ mới thì bạn chọn lại Gạch chân.'],
          ['Đang dùng Ubuntu hay Linux Mint thì cài Lotus được không?', 'Được. Lotus có kho phần mềm riêng, trang dự án có hướng dẫn cài cho Ubuntu, Debian, Fedora, Arch và NixOS.', ['Hướng dẫn cài Lotus', `${lotusSite}#installation`]],
          ['Mở văn bản cũ thấy toàn chữ lỗi thì làm sao?', 'Nếu văn bản gõ bằng phông .VnTime hay VNI-Times thì trên CaramOS, bấm chuột phải vào tệp, chọn Chuyển mã sang Unicode. CaramOS tạo tệp mới có thêm “(Unicode)” trong tên, tệp cũ để nguyên.'],
          ['Chạy thử từ USB có gõ tiếng Việt được không?', 'Được, từ bản 1.3.3. Riêng lúc đang cài CaramOS thì chưa gõ được chữ có dấu.'],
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
        pain: 'Hunting for a Vietnamese keyboard',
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
