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
// - CaramOS 1.6.0 (23/12/2026): Lotus 7.0.3, the same settings; its updates install by themselves with the system's
//   (since 1.5.4.9). Pictures: a CaramOS 1.6.0 VM.
// Not claimed: typing inside the installer (it does not work; the page says so), typing in Zalo, Wayland.
const shots = '/assets/screenshots';
// CaramOS 1.6.0 windows on its wallpaper, all the same size (public/assets/shots, each with an -800w copy for phones).
const shot = (name, alt) => [`/assets/shots/${name}.webp`, alt, 1600, 1000];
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
      // Written on its own and kept short, like parts-content.js (owner, 22/12/2026): TypingPage.jsx draws `sections` here.
      // The English has the earlier, longer blocks.
      hero: {
        title: 'Gõ tiếng Việt trên Linux',
        lead: 'CaramOS cài sẵn bộ gõ Lotus, đăng nhập vào là gõ được ngay.',
        cta: 'Tải CaramOS',
        link: ['Đang dùng Ubuntu, Linux Mint? ↓', `#${anchors.others}`],
        image: shot('go-tieng-viet', 'Trình soạn thảo của CaramOS với thư mời họp phụ huynh gõ bằng tiếng Việt có dấu'),
      },
      sections: [
        { id: anchors.caramos, title: 'Chuyển sang tiếng Anh', lead: 'Bấm Ctrl+Shift, bấm lần nữa là về tiếng Việt. Thanh tác vụ hiện chữ V hoặc chữ A.', image: shot('go-tieng-viet-thanh', 'Lời nhắn cho lớp 5A gõ trong trình soạn thảo, thanh tác vụ bên dưới hiện chữ V cạnh ngày âm lịch và đồng hồ') },
        {
          id: anchors.change, title: 'Telex, VNI, VIQR', lead: 'Máy để sẵn Telex. Quen VNI thì mở Cài đặt Lotus, đổi ở ô Kiểu gõ.',
          image: shot('kieu-go', 'Cài đặt Lotus, mục Tổng quan, ô Kiểu gõ đang mở: Telex, VNI, Telex + VNI, Telex + VNI + VIQR, VIQR, Microsoft layout'),
          table: {
            head: ['Kiểu gõ', 'Dấu thanh', 'Chữ có mũ, có móc'],
            rows: [
              ['Telex', '{{s}} sắc, {{f}} huyền, {{r}} hỏi, {{x}} ngã, {{j}} nặng', '{{aa}} â, {{aw}} ă, {{ow}} ơ, {{uw}} ư, {{dd}} đ'],
              ['VNI', '{{1}} sắc, {{2}} huyền, {{3}} hỏi, {{4}} ngã, {{5}} nặng', '{{a6}} â, {{a8}} ă, {{o7}} ơ, {{u7}} ư, {{d9}} đ'],
              ['VIQR', '{{\'}} sắc, {{`}} huyền, {{?}} hỏi, {{~}} ngã, {{.}} nặng', '{{a^}} â, {{a(}} ă, {{o+}} ơ, {{u+}} ư, {{dd}} đ'],
            ],
          },
        },
        { id: anchors.old, title: 'Văn bản cũ lỗi phông', lead: 'Văn bản gõ bằng .VnTime, VNI-Times mở ra toàn chữ lạ thì bấm chuột phải, chọn Chuyển mã sang Unicode. Tệp cũ giữ nguyên.', image: shot('chuyen-ma-unicode', 'Chuyển mã sang Unicode xong: tệp Công văn năm 2005 (Unicode).docx nằm cạnh tệp cũ') },
      ],
      lotus: {
        title: 'Bộ gõ Lotus',
        lead: 'Mã nguồn mở, do lập trình viên Việt Nam làm. Có bản mới thì CaramOS tự cập nhật.',
        items: [
          ['Kiểm tra chính tả', 'Gõ “windows” vẫn ra “windows”, không bị chèn dấu.'],
          ['Gõ tắt', 'Đặt sẵn từ hay dùng, ví dụ {{vn}} ra “Việt Nam”.'],
          ['Dấu kiểu cũ, kiểu mới', 'Máy để sẵn oà, uý. Quen òa, úy thì tắt ô “Sử dụng oà, uý”.'],
          ['Mật khẩu', 'Đang bật tiếng Việt, gõ mật khẩu “bans” vẫn là “bans”.'],
          ['Gạch chân khi gõ', 'Không thích thì đổi ở ô Chế độ trong Cài đặt Lotus.'],
          ['Chạy thử từ USB', 'Chưa cài CaramOS vào máy cũng gõ được.'],
        ],
        link: ['Trang của Lotus', lotusSite],
      },
      others: {
        title: 'Bộ gõ cho Ubuntu, Linux Mint',
        lead: 'Không dùng CaramOS thì bạn cài một trong bốn bộ gõ này, đều miễn phí.',
        head: ['Bộ gõ', 'Chạy trên', 'Cài từ đâu'],
        rows: [
          ['Lotus (fcitx5-lotus)', 'Fcitx5', 'Kho của dự án Lotus', '', lotusRepo],
          ['Unikey (fcitx5-unikey)', 'Fcitx5', 'Kho Ubuntu', '', unikeyRepo],
          ['Unikey (ibus-unikey)', 'IBus', 'Kho Ubuntu', ''],
          ['Bamboo (ibus-bamboo)', 'IBus', 'PPA của dự án, đã đình trệ khá lâu', '', bambooRepo],
        ],
        stepsTitle: 'Cài Unikey trên Ubuntu 24.04, Linux Mint 22',
        steps: [
          ['Cài gói', 'Mở Terminal, chạy {{sudo apt install fcitx5 fcitx5-unikey fcitx5-config-qt}}.'],
          ['Bật Fcitx5', 'Chạy {{im-config -n fcitx5}}, đăng xuất rồi đăng nhập lại.'],
          ['Thêm Unikey', 'Mở Fcitx 5 Configuration, thêm Unikey vào cột trái. Bấm Ctrl+Space để chuyển bộ gõ.'],
        ],
        note: 'Tên gói lấy theo kho Ubuntu 24.04, bọn mình chưa thử lại trên máy Ubuntu mới cài.',
      },
      faq: {
        title: 'Câu hỏi thường gặp',
        items: [
          ['Linux có gõ tiếng Việt được không?', 'Được. CaramOS cài sẵn bộ gõ Lotus. Ubuntu, Linux Mint thì bạn cài thêm Lotus, Unikey hoặc Bamboo.', ['Hướng dẫn cài Lotus', `${lotusSite}#installation`]],
          ['Có Unikey cho Linux không?', 'Có fcitx5-unikey và ibus-unikey, dùng lõi gõ của Unikey, cài từ kho Ubuntu. Lotus trên CaramOS gõ Telex, VNI cũng như Unikey.'],
          ['Lúc cài CaramOS có gõ tiếng Việt được không?', 'Chưa. Lúc đó chỉ gõ được chữ không dấu. Cài xong, đăng nhập vào là gõ được.'],
          ['Sao chữ đang gõ có gạch chân?', 'Lotus đang ở chế độ Gạch chân, gõ xong từ thì hết. Muốn bỏ thì đổi ô Chế độ trong Cài đặt Lotus. App nào gõ bị lỗi thì chọn lại Gạch chân.'],
          ['Sửa văn bản .VnTime, VNI-Times mà không chuyển mã được không?', 'Được. Trong Cài đặt Lotus, đổi ô Bảng mã sang TCVN3 (ABC) cho phông .VnTime, VNI Windows cho phông VNI-Times.'],
          ['Gõ bị lỗi thì báo ở đâu?', 'Bấm dấu ? ở góc phải thanh tác vụ để mở Góp ý & hỗ trợ.', ['Xem Góp ý & hỗ trợ', '/gop-y-ho-tro/']],
        ],
        ids: [undefined, undefined, anchors.limits],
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
