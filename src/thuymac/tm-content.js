// Every word of the ink-wash (thủy mặc) home page, in Vietnamese and English. After the hero comes one band per part of
// CaramOS (parts), each with a link to its own page, then Vietnam on the desktop, news, questions, download, lend a hand
// (owner, 21/12/2026: show what CaramOS has; no numbered steps). Vietnamese is written first; English is written on its
// own, never translated. Only what is true and checked. Links and numbers that other pages share stay in content.js.
import { VERSION, copy, releasedEn, releasedVi } from '../content.js';

// The newest update comes from the release notes (content.js), so a release only adds its note there: [version, title],
// the news band's "latest update" line.
const NOTES = { vi: copy.vi.releaseNotes, en: copy.en.releaseNotes };
const OTA = NOTES.vi[0][0];

export const tm = {
  vi: {
    intro: {
      tagline: 'CaramOS · hệ điều hành miễn phí cho người Việt',
      hint: 'Kéo để xoay trống · cuộn để đọc tiếp',
      skip: 'Bỏ qua phần mở đầu ↓',
      drum: 'Trống đồng cách điệu, logo CaramOS ở tâm. Kéo để xoay.',
      turned: (deg) => `Đã xoay ${deg} độ`,
    },
    // the owner, 10/12: each block opens with the old pain struck through, then what CaramOS does about it
    painLabel: 'Hết cảnh: ',
    hero: {
      pain: 'Linux khó dùng, phải gõ lệnh',
      line: 'Linux cho',
      typed: 'người Việt',
      sub: 'CaramOS dựa trên Linux Mint, làm sẵn những thứ người Việt cần: bật máy là gõ tiếng Việt, Zalo và bộ văn phòng cài 1 chạm, máy tự cập nhật. Miễn phí cho máy ở nhà, văn phòng, phòng máy trường học.',
      main: ['Tải CaramOS', 'Bản Cinnamon · 2,9 GB · máy từ 4 GB RAM'],
      how: 'Xem CaramOS có gì ↓',
      xfce: 'Tải bản Xfce (2,9 GB) cho máy 2 GB RAM, phòng máy',
      calm: 'Chạy thử từ USB trước, không đụng tới ổ cứng.',
      facts: [['Miễn phí, mã nguồn mở', 'Giấy phép GPL-3.0'], ['Cập nhật bảo mật đến 2029', 'Nền Linux Mint 22.3, Ubuntu 24.04 LTS']],
      badgeAlt: 'Xếp hạng tháng của CaramOS trên Unikorn',
      badgeLink: 'Xem CaramOS trên Unikorn ↗',
    },
    // The parts of CaramOS, one band each, in the order of the page (ThuyMacHome.jsx PARTS). Owner, 22/12/2026: a heading
    // that says plainly what the part is, one very short line, "Tìm hiểu thêm", nothing else; the detail is on its page.
    // Vietnamese first; the English is written on its own. image: [file, alt] of public/assets/shots/<file>.webp.
    parts: {
      looks: {
        name: 'Giao diện',
        title: 'CaramOS Looks',
        lead: 'Dùng giao diện CaramOS, hoặc đổi sang kiểu Windows, macOS, Hyprland chỉ bằng một lần bấm.',
        link: '/caramos-looks/',
      },
      apps: {
        name: 'App Center',
        title: 'Cài và gỡ ứng dụng chỉ một chạm',
        lead: 'Tìm, cài, cập nhật, gỡ bỏ ở cùng một chỗ. Tiện hơn Windows: khỏi lên mạng tìm tệp cài, khỏi cập nhật từng ứng dụng.',
        link: '/app-center/',
        image: ['app-center', 'App Center: bên trái tìm bộ văn phòng, mỗi ứng dụng có nút Cài đặt; bên phải danh sách ứng dụng đã cài, bấm Gỡ là gỡ'],
      },
      help: {
        name: 'Góp ý & hỗ trợ',
        title: 'Đội ngũ hỗ trợ ở ngay trên máy',
        lead: 'Bấm nút là gửi câu hỏi tới đội CaramOS, trả lời bằng tiếng Việt. Khỏi phải lên diễn đàn tự dò như nhiều bản Linux khác.',
        link: '/gop-y-ho-tro/',
        image: ['ho-tro', 'Góp ý & hỗ trợ: ô viết câu hỏi, bên cạnh là danh sách yêu cầu đã được trả lời'],
      },
      drivers: {
        name: 'Kiểm tra driver',
        title: 'Tự tìm driver còn thiếu, bấm là cài',
        lead: 'Thiếu driver là nỗi khổ quen thuộc khi dùng Linux. CaramOS kiểm tra từng phần cứng rồi cài giúp bạn, khỏi gõ lệnh.',
        link: '/kiem-tra-driver/',
        image: ['kiem-tra-driver', 'Kiểm tra driver: một máy còn thiếu driver NVIDIA với nút Cài driver, một máy đã đủ driver, mọi phần cứng hoạt động (phần cứng mẫu)'],
      },
      typing: {
        name: 'Bộ gõ Lotus',
        title: 'Gõ tiếng Việt có sẵn',
        lead: 'Telex hoặc VNI, không cần cài thêm bộ gõ.',
        link: '/go-tieng-viet/',
        image: ['go-tieng-viet', 'Soạn văn bản tiếng Việt có dấu trên CaramOS'],
      },
      printer: {
        name: 'Máy in',
        title: 'Hỗ trợ máy in Canon',
        lead: '26 dòng máy, từ LBP2900 đến máy in mạng.',
        link: '/may-in/',
        image: ['may-in', 'Kiểm tra driver tìm thấy máy in Canon LBP2900 và hiện nút Cài driver máy in'],
      },
      update: {
        name: 'Trung tâm cập nhật',
        title: 'Tự động cập nhật',
        lead: 'Máy tự cài bản mới, dữ liệu và ứng dụng giữ nguyên.',
        link: '/cap-nhat/',
        image: ['cap-nhat', 'Trung tâm cập nhật với nút Tự động cập nhật đang bật'],
      },
      business: {
        name: 'CaramOS Doanh nghiệp',
        title: 'CaramOS cho doanh nghiệp',
        lead: 'Một người quản lý được máy tính cả công ty: cài đặt, hỗ trợ từ xa, kiểm kê tài sản. Không tốn tiền bản quyền.',
        link: '/doanh-nghiep/',
        image: ['doanh-nghiep', 'CaramOS Doanh nghiệp, trang Tổng quan'],
      },
      school: {
        name: 'Phòng máy',
        title: 'CaramOS cho giáo dục',
        lead: 'Giáo viên xem màn hình cả lớp, chiếu bài, khóa máy. Có 17 phần mềm học tập, chạy được trên máy 2 GB RAM.',
        link: '/giao-duc/',
        image: ['giao-duc', 'Máy giáo viên thấy màn hình sáu máy học sinh: vẽ tranh, luyện gõ phím, lập trình Python, soạn văn bản'],
      },
      signing: {
        name: 'Ký số CaramOS',
        title: 'Ký số tệp PDF',
        lead: 'Ký bằng USB token, kiểm tra chữ ký. Đang thử nghiệm.',
        link: '/chu-ky-so/',
        image: ['chu-ky-so', 'Ký số CaramOS: chọn tệp PDF, chọn chứng thư số rồi bấm Ký'],
      },
    },
    more: 'Tìm hiểu thêm',
    viet: {
      title: 'Hình nền Việt Nam và lịch âm',
      items: [
        ['Hình nền Việt Nam mỗi ngày', '45 ảnh phong cảnh, mỗi ngày đổi một ảnh.', ['Xem 45 ảnh →', '/wallpapers/']],
        ['Lịch âm trên đồng hồ', 'Xem ngày âm, mùng một và ngày rằm ngay trên đồng hồ.'],
      ],
      caption: 'Ruộng bậc thang mùa lúa chín, Hà Giang. Ảnh: minhphuc_99kdd, phạm vi công cộng, Wikimedia Commons.',
      calendar: 'Âm lịch: mùng 2 tháng 11 năm Bính Ngọ',
      week: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
      alt: 'Màn hình CaramOS với hình nền ruộng bậc thang Hà Giang; lịch mở từ đồng hồ hiện ngày âm.',
    },
    news: {
      title: 'Tin mới',
      release: `Bản mới nhất, ${OTA}: ${NOTES.vi[0][1]}.`,
      whatsNew: ['Xem có gì mới →', '/co-gi-moi/'],
      all: ['Xem tất cả tin tức →', '/tin-tuc/'],
      // [slug, label, short title]: the articles keep their full titles
      rows: [['caramos-skypc', 'Đối tác', 'CaramOS x skyPC: máy nhẹ ở đây, máy mạnh ở xa'], ['caramos-chitup-office', 'Đối tác', 'CHITUP Office, bộ văn phòng của người Việt, đã có trong App Center']],
    },
    faq: {
      title: 'Trước khi cài',
      all: ['Xem cả 17 câu hỏi →', '/hoi-dap/'],
      copy: 'Chép lệnh', copied: 'Đã chép',
      items: [
        ['Dùng Linux có khó không?', ['Dùng CaramOS thì dễ. Cài ứng dụng, cài driver hay cập nhật đều có nút để bấm, bạn không phải gõ lệnh. Lỡ gặp khó thì bấm dấu ? trên thanh tác vụ để hỏi cộng đồng.']],
        ['CaramOS thay được Windows không?', ['Việc hằng ngày thì được: lướt web, Zalo, soạn văn bản, làm bảng tính, họp trực tuyến, xem phim. Nếu bạn cần Photoshop, AutoCAD hay game có phần mềm chống gian lận thì nên giữ Windows, vì các phần mềm này không chạy trên CaramOS.']],
        ['CaramOS có mất phí không?', ['Không. Dùng ở nhà, ở trường hay ở công ty đều miễn phí, cập nhật cũng vậy. Riêng driver của Canon và CHITUP Office có điều khoản sử dụng riêng của hãng.']],
        ['Máy đang dùng Windows 10, chuyển sang CaramOS được không?', ['Được. Microsoft ngừng hỗ trợ Windows 10 từ 14/10/2025, mà nhiều máy cũ lại không cài được Windows 11. CaramOS chạy được trên máy 2 GB RAM và có bản vá bảo mật tới năm 2029.']],
        ['Đang dùng CaramOS bản cũ thì nâng cấp thế nào?', [
          'Bạn không phải cài lại máy. Từ bản 1.5.0, máy tự cập nhật. Từ bản 1.0.2 đến trước 1.5.0, mở Trung tâm cập nhật, bấm Cập nhật rồi nhập mật khẩu.',
          'Bản 1.0.1 chưa có Trung tâm cập nhật. Bạn chạy lệnh này một lần, rồi mở “Trung tâm cập nhật CaramOS” trong menu.',
          { command: 'install' },
          'Muốn cập nhật ngay thì chạy lệnh:',
          { command: 'upgrade' },
        ]],
        ['Đội làm CaramOS có dùng AI không?', ['Có. Từ tháng 10/2026, Vietnam Linux Family (VNLF) dùng Claude, AI của Anthropic, để viết mã, chạy thử và soạn nháp. Làm gì, sửa gì và phát hành ngày nào vẫn do người trong VNLF quyết định và kiểm tra lại.']],
        ['Cài CaramOS có mất dữ liệu không?', ['Chạy thử từ USB thì không mất gì. Lúc cài, nếu bạn chọn xóa ổ đĩa thì mọi thứ trên ổ đó sẽ mất, nên hãy chép dữ liệu quan trọng ra chỗ khác trước. Cài xong, ứng dụng Chuyển dữ liệu từ Windows giúp bạn đưa tài liệu, ảnh sang máy mới.']],
      ],
    },
    download: {
      title: ['Tải CaramOS', 'miễn phí'],
      sub: `CaramOS ${VERSION}, phát hành ${releasedVi}. Hai bản có tính năng như nhau. Máy yếu và phòng máy trường học nên chọn Xfce.`,
      cinnamon: ['Tải bản Cinnamon', '2,9 GB · máy từ 4 GB RAM'],
      xfce: ['Tải bản Xfce', '2,9 GB · máy 2 GB RAM, phòng máy'],
      sha: 'Kiểm mã SHA256:',
      mirror: 'Tải dự phòng từ SourceForge ↗:',
      // checked: the GitHub release page of the version holds the notes and the SHA256 files
      release: `Xem bản phát hành ${VERSION} trên GitHub ↗`,
      afterLabel: 'Sau khi tải',
      after: ['Ghi tệp ISO ra USB (từ 4 GB).', 'Khởi động máy từ USB để chạy thử.', 'Mở Kiểm tra driver.', 'Bấm «Cài đặt CaramOS».'],
      // Windows' "Shut down" leaves it hibernated (fast startup); its partition must not be made smaller then.
      besideWindows: ['Cài cạnh Windows?', 'Sao lưu dữ liệu quan trọng trước. Rồi trong Windows, bấm Khởi động lại, đừng bấm Tắt máy, và khởi động từ USB ngay sau đó. Bấm Tắt máy thì Windows thường chỉ ngủ, cài cạnh lúc đó có thể mất dữ liệu.'],
      compare: 'So sánh hai bản',
      // While 1.7.0.2 goes out in stages; at 100 % back to: 'Máy đang chạy CaramOS thì tự cập nhật, bạn không cần tải lại.'
      installed: 'Máy đang chạy CaramOS thì không cần tải lại. Bản 1.7.0.2 tự tới dần trong những ngày tới, máy trước máy sau, bạn không phải làm gì.',
      // Only while the page about Linux Mint is open (src/convert-content.js).
      mint: ['Đang dùng Linux Mint?', 'Chuyển sang CaramOS mà không phải cài lại máy. Bạn mở Terminal rồi chạy dòng này:'],
      table: {
        head: ['', 'Bản Cinnamon', 'Bản Xfce'],
        rows: [
          ['Dành cho', 'Máy từ 4 GB RAM', 'Máy 2 GB RAM, máy cũ, phòng máy ở trường'],
          ['Cấu hình', 'Chip 64-bit, ổ đĩa trống 20 GB', 'Chip 64-bit, ổ đĩa trống 20 GB'],
          ['RAM khi vừa bật máy*', 'Khoảng 780 MB', 'Khoảng 610 MB'],
          ['Giao diện', 'Tiếng Việt', 'Tiếng Anh, đúng chữ trong sách Tin học. Chọn tiếng Việt lúc cài thì có giao diện tiếng Việt.'],
          ['Tệp ISO', '2,9 GB', '2,9 GB'],
        ],
        both: ['Cả hai bản có', 'Bộ gõ Lotus, App Center, Kiểm tra driver, Trung tâm cập nhật'],
        note: '* Đo bằng Task Manager lúc vừa bật máy, trên cùng một máy 2 GB RAM. Muốn chuyển từ Cinnamon sang Xfce thì cài lại bằng tệp ISO Xfce.',
      },
    },
    give: {
      title: 'Góp một tay',
      lead: 'Ủng hộ dự án bằng chuyển khoản hoặc mã QR.',
      clap: 'Bình chọn (Clap) cho CaramOS trên Unikorn ↗',
      partner: ['Làm phần mềm cho người Việt? ', 'Trở thành đối tác →', '/lien-he/'],
      month: (month) => `Tháng ${Number(String(month).slice(5))}`,
      count: (n) => (n ? `${n} lượt ủng hộ` : 'Chưa có lượt ủng hộ nào'),
      button: 'Ủng hộ CaramOS →',
      account: 'Số tài khoản', content: 'Nội dung chuyển khoản',
      note: 'Ghi thêm tên sau nội dung nếu muốn hiện tên.',
      qrAlt: 'Mã QR chuyển khoản ủng hộ CaramOS',
      loading: 'Đang tải số liệu tháng này…',
      missing: 'Chưa tải được tài khoản nhận. Bạn ủng hộ qua MoMo, PayPal hoặc Ko-fi ở trang Ủng hộ nhé.',
      full: 'Tháng này đã đủ. Cảm ơn mọi người rất nhiều!',
      progress: (p) => `Đã đạt ${p}% mục tiêu tháng này`,
    },
  },

  // For Linux users anywhere, not for Vietnamese readers (owner, 22/12/2026): no Vietnamese typing, Zalo, lunar dates or
  // bank transfer. A part missing here has no band on the English home (ThuyMacHome.jsx, PARTS); its page stays.
  en: {
    intro: {
      tagline: 'CaramOS · a free Linux desktop from Vietnam',
      hint: 'Drag to turn the drum · scroll to read on',
      skip: 'Skip the intro ↓',
      drum: 'A stylised bronze drum with the CaramOS logo at its centre. Drag to turn it.',
      turned: (deg) => `Turned ${deg} degrees`,
    },
    painLabel: 'No more: ',
    hero: {
      pain: 'Linux is hard and full of commands',
      line: 'Linux that feels',
      typed: 'like home',
      sub: 'A free desktop based on Linux Mint. Pick a look you already know, install apps in one click, and let updates take care of themselves.',
      main: ['Download CaramOS', 'Cinnamon · 2.9 GB · 4 GB of RAM or more'],
      how: 'See what’s inside ↓',
      xfce: 'Download Xfce (2.9 GB) for computers with 2 GB of RAM',
      calm: 'Try it from a USB stick first: pick “CaramOS (English)” when it starts. Your disk stays untouched.',
      facts: [['Free and open source', 'GPL-3.0 licence'], ['Security updates until 2029', 'Based on Linux Mint 22.3, Ubuntu 24.04 LTS']],
      badgeAlt: 'CaramOS in the Unikorn monthly ranking',
      badgeLink: 'See CaramOS on Unikorn ↗',
    },
    // Written for English readers on its own, not translated from the Vietnamese above.
    parts: {
      looks: {
        name: 'Desktop',
        title: 'CaramOS Looks',
        lead: 'Keep the CaramOS desktop, or switch to a Windows, macOS or Hyprland style with one click.',
        link: '/en/caramos-looks/',
      },
      apps: {
        name: 'App Center',
        title: 'Install and remove apps in one click',
        lead: 'Chrome, VS Code, Telegram, ONLYOFFICE and hundreds more, in one place.',
        link: '/en/app-center/',
        image: ['en/app-center', 'The App Center: a search for music apps, each with an Install button, and the installed apps with a Remove item'],
      },
      light: {
        name: 'Xfce edition',
        title: 'Good for old computers',
        lead: 'About 610 MB of RAM after start. A computer with 2 GB is enough.',
        link: '#download',
        linkText: 'Compare the two editions',
        image: ['en/xfce-160', 'The CaramOS Xfce desktop with the Control Center open'],
      },
      drivers: {
        name: 'Driver Check',
        title: 'Finds missing drivers and installs them',
        lead: 'Wi-Fi, graphics, sound, printers. It works from the USB stick too, so you know before you install.',
        link: '/en/driver-check/',
        image: ['en/driver-check', 'Driver Check: one computer missing its NVIDIA driver with an install button, one with every driver in place (sample hardware)'],
      },
      update: {
        name: 'Update Center',
        title: 'Updates that stay out of your way',
        lead: 'They install in the background. No forced restarts.',
        link: '/en/updates/',
        image: ['en/updates', 'The Update Center with Automatic updates on'],
      },
      school: {
        name: 'Computer Lab',
        title: 'Run a school computer lab',
        lead: 'See every screen, share a lesson, lock the keyboards. Free for schools.',
        link: '/en/education/',
        image: ['en/education', 'The teacher’s computer showing six student screens: drawing, typing practice, Python and a document'],
      },
      help: {
        name: 'Feedback & Help',
        title: 'Talk to the people who make it',
        lead: 'Ask a question or report a bug from the taskbar.',
        link: '/en/feedback-help/',
        image: ['en/feedback-help', 'Feedback & Help: a question being written, next to a list of answered requests'],
      },
    },
    more: 'Learn more',
    viet: {
      title: 'A new view of Vietnam every day',
      items: [
        ['Where CaramOS comes from', '45 landscapes from north to south, one a day on your desktop. You can turn it off, or use your own.', ['See the 45 photos →', '/wallpapers/']],
      ],
      caption: 'Rice terraces at harvest time, Hà Giang. Photo: minhphuc_99kdd, public domain, Wikimedia Commons.',
      alt: 'A CaramOS desktop with the Hà Giang rice terraces as its wallpaper.',
    },
    news: {
      title: 'News',
      release: `The newest update, ${OTA}: ${NOTES.en[0][1]}.`,
      whatsNew: ['See what’s new →', '/en/whats-new/'],
      all: ['See all news →', '/en/news/'],
      rows: [['caramos-skypc', 'Partner', 'CaramOS x skyPC: a light computer here, a powerful one far away']],
    },
    faq: {
      title: 'Before you install',
      all: ['See all questions →', '/en/faq/'],
      copy: 'Copy command', copied: 'Copied',
      items: [
        ['Is it in English?', ['Yes. Pick “CaramOS (English)” when the USB stick starts, and the desktop, the installer and the CaramOS apps are in English. CaramOS is made in Vietnam, so some help pages and posts are in Vietnamese only.']],
        ['How is it different from Linux Mint?', ['CaramOS is built on Linux Mint and keeps its updates. It adds its own desktop looks, the App Center, Driver Check, background updates, a Control Center and the Computer Lab tool.']],
        ['Can it replace Windows?', ['For everyday work, yes: the web, documents, meetings, music and films. It does not run Photoshop, AutoCAD or games with anti-cheat.']],
        ['Windows 10 support has ended. Can I switch to CaramOS?', ['Yes. Windows 10 support ended on 14 October 2025, and many older computers cannot move to Windows 11. CaramOS is free, runs on 2 GB of RAM and gets security updates until 2029.']],
        ['I run an older CaramOS. How do I upgrade?', [
          'No reinstall needed. Computers on 1.5.0 or later install new versions by themselves. From 1.0.2: open the Update Center, click Update and enter your password.',
          'Version 1.0.1 has no Update Center yet: run this command once, then open “CaramOS Update Center” from the menu.',
          { command: 'install' },
          'To upgrade right now without waiting for the notice:',
          { command: 'upgrade' },
        ]],
        ['Is AI used to make CaramOS?', ['Yes. Since October 2026, Vietnam Linux Family (VNLF) uses Claude, Anthropic’s AI, to write code, test and draft. People in VNLF decide what to build, review the work and choose the release dates.']],
        ['Will installing Linux delete my data?', ['Not when you try it from USB. When installing, choosing to erase the disk deletes everything on that disk. Copy important files to a USB stick before you install.']],
      ],
    },
    download: {
      title: ['Download CaramOS', 'for free'],
      sub: `CaramOS ${VERSION}, released on ${releasedEn}. Both editions have the same features. Choose Xfce for older computers.`,
      cinnamon: ['Download Cinnamon', '2.9 GB · 4 GB of RAM or more'],
      xfce: ['Download Xfce', '2.9 GB · 2 GB of RAM or more'],
      sha: 'Check SHA256:',
      mirror: 'Backup download from SourceForge ↗:',
      release: `See the ${VERSION} release on GitHub ↗`,
      afterLabel: 'After downloading',
      after: ['Write the ISO to a USB stick (4 GB or more).', 'Start the computer from it and pick «CaramOS (English)».', 'Open Driver Check to see that your hardware works.', 'Click «Install CaramOS».'],
      besideWindows: ['Installing next to Windows?', 'Back up what matters first. Then choose Restart in Windows, not Shut down, and start from the USB stick right away. After Shut down, Windows is often only asleep, and installing next to it then can lose data.'],
      compare: 'Compare the two editions',
      // While 1.7.0.2 goes out in stages; at 100 % back to: 'Already on CaramOS? It updates itself; no need to download again.'
      installed: 'Already on CaramOS? No need to download again. 1.7.0.2 arrives by itself over the coming days, on some computers sooner than on others.',
      mint: ['Already on Linux Mint?', 'Move it to CaramOS without a reinstall. Open Terminal and run this line:'],
      table: {
        head: ['', 'Cinnamon', 'Xfce'],
        rows: [
          ['For', '4 GB of RAM or more', '2 GB of RAM, older computers, school labs'],
          ['Needs', '64-bit processor, 20 GB of free disk', '64-bit processor, 20 GB of free disk'],
          ['RAM right after start*', 'About 780 MB', 'About 610 MB'],
          ['ISO file', '2.9 GB', '2.9 GB'],
        ],
        both: ['Both have', 'App Center, Driver Check, Update Center, CaramOS Looks'],
        note: '* What Task Manager shows right after start, measured the same way on the same 2 GB computer. To move a computer from Cinnamon to Xfce, install fresh from the Xfce ISO.',
      },
    },
    give: {
      title: 'Lend a hand',
      lead: 'CaramOS is free. A gift helps pay for the servers and the work.',
      // English readers get the ways that work anywhere instead of the bank transfer QR.
      ways: ['Give with PayPal or Ko-fi →', '/support/'],
      star: ['Star CaramOS on GitHub ↗'],
      report: ['Report a bug or send a change ↗'],
      clap: 'Vote (Clap) for CaramOS on Unikorn ↗',
      partner: ['Making software for Linux? ', 'Get in touch →', '/en/contact/'],
      month: (month) => new Date(`${month}-01T00:00:00Z`).toLocaleString('en', { month: 'long', timeZone: 'UTC' }),
      count: (n) => (n ? `${n} ${n === 1 ? 'gift' : 'gifts'}` : 'No gifts yet'),
      button: 'Support CaramOS →',
      account: 'Account number', content: 'Transfer message',
      note: 'Add your name after the message to have it shown.',
      qrAlt: 'Bank transfer QR code to support CaramOS',
      loading: 'Loading this month’s numbers…',
      missing: 'This month’s numbers did not load. You can still give through PayPal or Ko-fi.',
      full: 'This month is covered. Thank you all so much!',
      progress: (p) => `${p}% of this month’s goal`,
    },
  },
};
