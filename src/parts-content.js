// The pages of the parts of CaramOS that had none: CaramOS Looks, Driver Check, Feedback & Help and automatic updates
// (src/PartPage.jsx draws them all). content.js adds them to copy.vi and copy.en, before its typography pass.
//
// Each language is written on its own, Vietnamese first; neither is a translation of the other (owner, 21/12/2026).
//
// Checked on 22/12/2026:
// - Looks: caramos-looks 9c1459c (README.md, look/presets, look/modules, look/customize.py): six looks, each light and
//   dark; undo keeps the last 10; "Giữ giao diện này?" waits 15 s; .caramos-look files; the first-login chooser shows
//   five looks. Memory: docs/performance budget (#358), the heaviest look 38 MB over classic on Cinnamon, 20 MB on Xfce.
//   Looks ships with CaramOS 1.6.0: these pages go online with that release, not before.
// - Pictures: a VM with the 1.6.0 build. Driver Check runs on its built-in sample hardware (demo.py), and the alt text says so.
// - Driver Check, Feedback & Help, updates: the facts already on the site (content.js features and whatsNew).
const shots = '/assets/screenshots';
const look = (name, alt) => [`${shots}/looks-160-${name}-1600w.webp`, alt, 1600, 900, `${shots}/looks-160-${name}-800w.webp`];
// the same desktops with the English interface, on a 1.6.0 VM
const lookEn = (name, alt) => [`/assets/shots/en/look-${name}.webp`, alt, 1600, 900, `/assets/shots/en/look-${name}-800w.webp`];
// a window on the CaramOS wallpaper, every one the same size (public/assets/shots, shot at 200 % and cut to 1040 × 650)
const shot = (name, alt) => [`/assets/shots/${name}.webp`, alt, 1600, 1000];
const page = (vi, en) => ({ vi, en });

// [id, name, dark picture, light picture]: the home page and the CaramOS Looks page share them.
export const lookGallery = {
  vi: [
    ['caramos', 'CaramOS', 'Thanh tác vụ nổi, đồng hồ có ngày âm.', look('caramos-dark', 'CaramOS bản tối: menu Start mở ở góc trái, thanh tác vụ bo tròn ở dưới, ngày dương và ngày âm bên phải'), look('caramos-light', 'CaramOS bản sáng với hình nền núi và quả khế')],
    ['classic', 'CaramOS cổ điển', 'Giao diện CaramOS từ trước tới nay.', look('caramos-classic-dark', 'CaramOS cổ điển bản tối: menu Start mở, thanh tác vụ chia ba cụm'), look('caramos-classic-light', 'CaramOS cổ điển bản sáng: menu Start mở, thanh tác vụ chia ba cụm')],
    ['windows', 'Kiểu Windows', 'Thanh tác vụ liền, Start ở giữa.', look('win-dark', 'Kiểu Windows bản tối: menu Start mở giữa màn hình, thanh tác vụ liền một dải'), look('win-light', 'Kiểu Windows bản sáng: menu Start mở giữa màn hình, thanh tác vụ liền một dải')],
    ['macos', 'Kiểu macOS', 'Thanh trên, Dock và Control Center.', look('mac-dark', 'Kiểu macOS bản tối: Dock ở dưới, Control Center mở ở góc phải trên'), look('mac-light', 'Kiểu macOS bản sáng: Dock ở dưới, Control Center mở ở góc phải trên')],
    ['hyprland', 'Kiểu Hyprland', 'Ba thanh nhỏ, dành cho người dùng bàn phím.', look('hypr-dark', 'Kiểu Hyprland bản tối: menu khung vuông ở giữa, ba thanh nhỏ ở dưới'), look('hypr-light', 'Kiểu Hyprland bản sáng: menu khung vuông ở giữa, ba thanh nhỏ ở dưới')],
  ],
  en: [
    ['caramos', 'CaramOS', 'A floating taskbar, one accent colour.', lookEn('caramos-dark', 'CaramOS in dark: the Start menu open on the left, a rounded taskbar, the date and the lunar date on the right'), lookEn('caramos-light', 'CaramOS in light, the Start menu open over a wallpaper of misty mountains')],
    ['classic', 'CaramOS classic', 'The desktop CaramOS has had until now.', lookEn('caramos-classic-dark', 'CaramOS classic in dark: the Start menu open, the taskbar in three groups'), lookEn('caramos-classic-light', 'CaramOS classic in light: the Start menu open, the taskbar in three groups')],
    ['windows', 'Windows style', 'A solid taskbar with Start in the middle.', lookEn('win-dark', 'Windows style in dark: the Start menu open in the middle above a solid taskbar'), lookEn('win-light', 'Windows style in light: the Start menu open in the middle above a solid taskbar')],
    ['macos', 'macOS style', 'A top bar, a Dock and a Control Center.', lookEn('mac-dark', 'macOS style in dark: the Dock below, the Control Center open at the top right'), lookEn('mac-light', 'macOS style in light: the Dock below, the Control Center open at the top right')],
    ['hyprland', 'Hyprland style', 'Three small bars, made for the keyboard.', lookEn('hypr-dark', 'Hyprland style in dark: a square menu in the middle, three small bars below'), lookEn('hypr-light', 'Hyprland style in light: a square menu in the middle, three small bars below')],
  ],
};

const looks = page({
  seo: {
    title: 'CaramOS Looks: đổi giao diện Linux theo ý thích',
    description: 'CaramOS Looks có sáu giao diện dựng sẵn, sáng và tối: CaramOS, cổ điển, kiểu Windows, macOS, Hyprland, Unity. Chỉnh được thanh tác vụ, menu Start, biểu tượng, hình nền.',
  },
  navName: 'CaramOS Looks',
  gallery: { title: 'Các giao diện có sẵn', light: 'Sáng', dark: 'Tối', label: 'Giao diện' },
  hero: {
    title: 'CaramOS Looks',
    lead: 'Sáu giao diện dựng sẵn, sáng và tối. Chọn một giao diện, cả màn hình đổi theo. Đang là bản beta.',
    cta: 'Tải CaramOS',
  },
  sections: [
    { id: 'chon-nhanh', title: 'Chọn nhanh', lead: 'Bấm vào một giao diện để dùng. Không ưng thì bấm Hoàn tác.', image: shot('looks-chon-nhanh', 'CaramOS Looks, trang Chọn nhanh, liệt kê CaramOS, CaramOS cổ điển, kiểu Hyprland, macOS, Unity và Windows') },
    { id: 'thanh-tac-vu', title: 'Thanh tác vụ và menu Start', lead: 'Đổi vị trí, màu, độ trong, bo góc, hoặc tách thành từng khối.', image: shot('looks-thanh-tac-vu', 'CaramOS Looks, trang Thanh tác vụ, với vị trí, khoảng cách mép màn hình và các khối') },
    { id: 'bieu-tuong', title: 'Biểu tượng, phông chữ, con trỏ chuột', lead: 'Bảy bộ biểu tượng và nhiều kiểu con trỏ, đổi riêng từng thứ.', image: shot('looks-bieu-tuong', 'CaramOS Looks, trang Biểu tượng, với các bộ Tela tròn, kiểu Windows 11, Humanity') },
    { id: 'hinh-nen', title: 'Hình nền', lead: 'Hình nền CaramOS vẽ riêng, có bản sáng và bản tối.', image: shot('looks-hinh-nen', 'CaramOS Looks, trang Hình nền, với các hình Cánh hoa, Dải lụa, Hoa khế') },
  ],
  faq: {
    title: 'Câu hỏi thường gặp',
    items: [
      ['Bản beta nghĩa là gì?', 'CaramOS Looks dùng được rồi nhưng vẫn đang hoàn thiện. Thấy lỗi hay chỗ chưa ưng, bấm dấu hỏi ở góc phải thanh tác vụ rồi chọn Góp ý.'],
      ['Đổi giao diện có mất dữ liệu không?', 'Không. CaramOS Looks chỉ đổi cách hiển thị, tệp và ứng dụng giữ nguyên.'],
      ['Kiểu Windows có chạy được phần mềm Windows không?', 'Không. Kiểu Windows chỉ đổi cách sắp xếp màn hình, bên dưới vẫn là Linux.'],
      ['Máy có chậm đi không?', 'Giao diện nặng nhất dùng thêm khoảng 40 MB RAM trên bản Cinnamon và 20 MB trên bản Xfce so với giao diện cổ điển.'],
      ['Quay về giao diện cũ thế nào?', 'Mở CaramOS Looks, chọn “CaramOS cổ điển”.'],
      ['Chia sẻ giao diện của mình được không?', 'Được. Lưu giao diện thành tệp .caramos-look rồi gửi cho người khác. Tệp chỉ chứa lựa chọn giao diện.'],
      ['Có cần mạng không?', 'Một số giao diện cần tải thêm bộ biểu tượng ở lần chọn đầu, khoảng 4 đến 10 MB.'],
    ],
  },
}, {
  seo: {
    title: 'CaramOS Looks: choose how your Linux desktop looks',
    description: 'CaramOS Looks comes with six desktops in light and dark: CaramOS, classic, and Windows, macOS, Hyprland and Unity styles. Adjust the taskbar, Start menu, icons and wallpaper.',
  },
  navName: 'CaramOS Looks',
  gallery: { title: 'Ready-made looks', light: 'Light', dark: 'Dark', label: 'Looks' },
  hero: {
    title: 'CaramOS Looks',
    lead: 'Six ready-made desktops, light and dark. Pick one and everything follows. In beta.',
    cta: 'Download CaramOS',
  },
  sections: [
    { id: 'quick-pick', title: 'Quick pick', lead: 'Click a look to use it. Undo brings the last one back.', image: shot('en/looks-quick-pick', 'CaramOS Looks listing CaramOS, CaramOS classic and the Hyprland, macOS, Unity and Windows styles') },
    { id: 'taskbar', title: 'Taskbar and Start menu', lead: 'Change position, colour, transparency and corners, or split the bar into blocks.', image: shot('en/looks-taskbar', 'The Taskbar page of CaramOS Looks') },
    { id: 'icons', title: 'Icons, fonts and pointers', lead: 'Seven icon sets and several pointers, each set on its own.', image: shot('en/looks-icons', 'The Icons page of CaramOS Looks') },
    { id: 'wallpaper', title: 'Wallpapers', lead: 'Drawn for CaramOS, in light and dark.', image: shot('en/looks-wallpaper', 'The Wallpaper page of CaramOS Looks') },
  ],
  faq: {
    title: 'Questions',
    items: [
      ['What does beta mean?', 'CaramOS Looks works, and it is still being polished. If something is broken or feels wrong, click the question mark at the right end of the taskbar, then Send feedback.'],
      ['Will changing the look delete anything?', 'No. It changes how the desktop is drawn; files and apps stay as they are.'],
      ['Does the Windows style run Windows programs?', 'No. It only arranges the desktop that way. Underneath it is still Linux.'],
      ['Does it slow the computer down?', 'The heaviest look uses about 40 MB more memory on Cinnamon and 20 MB more on Xfce than the classic one.'],
      ['How do I get the old desktop back?', 'Open CaramOS Looks and pick “CaramOS classic”.'],
      ['Can I share my look?', 'Yes. Save it as a .caramos-look file and send it. The file holds appearance settings only.'],
      ['Do I need the internet?', 'Some looks download their icons the first time, about 4 to 10 MB.'],
    ],
  },
});

const drivers = page({
  seo: {
    title: 'Kiểm tra driver trên Linux, cài driver bằng một nút',
    description: 'Kiểm tra driver của CaramOS xem Wi-Fi, âm thanh, card đồ họa, Bluetooth, máy in đã chạy chưa. Thiếu driver NVIDIA, Broadcom hay Canon thì bấm nút để cài.',
  },
  navName: 'Kiểm tra driver',
  hero: {
    title: 'Kiểm tra driver',
    lead: 'Xem phần cứng nào đã chạy, cài driver còn thiếu bằng một nút.',
    cta: 'Tải CaramOS',
    image: shot('kiem-tra-driver', 'Kiểm tra driver đề xuất cài driver NVIDIA 580 cho card GeForce GTX 1650 (phần cứng mẫu)'),
  },
  sections: [
    { id: 'chay-thu', title: 'Chạy thử trước khi cài', lead: 'Khởi động CaramOS từ USB, mở Kiểm tra driver để biết máy có dùng được không.', image: shot('du-driver', 'Kiểm tra driver báo máy đã đủ driver, Wi-Fi, mạng dây, đồ họa, âm thanh và Bluetooth đều hoạt động (phần cứng mẫu)') },
    { id: 'may-in', title: 'Driver máy in Canon', lead: 'Cắm máy in Canon LBP2900, LBP6300dn… rồi bấm Cài driver máy in.', image: shot('may-in', 'Kiểm tra driver tìm thấy máy in Canon LBP2900 và hiện nút Cài driver máy in (phần cứng mẫu)'), link: ['Xem các máy in được hỗ trợ →', '/may-in/'] },
  ],
  faq: {
    title: 'Câu hỏi thường gặp',
    items: [
      ['Chưa có mạng thì cài driver Wi-Fi thế nào?', 'Cắm dây mạng, hoặc nối điện thoại qua USB và bật chia sẻ mạng. Kiểm tra driver có hướng dẫn từng bước.'],
      ['Chạy thử từ USB có ảnh hưởng Windows không?', 'Không. Ổ cứng chỉ thay đổi khi bạn bấm Cài đặt CaramOS.'],
      ['Kiểm tra nhiều máy thì làm sao?', 'Bấm Lưu báo cáo trên từng máy, mỗi máy có một tệp kết quả.'],
      ['Vẫn còn lỗi thì hỏi ai?', 'Bấm Nhờ giúp đỡ trong cửa sổ để gửi cho cộng đồng Vietnam Linux Family.'],
    ],
  },
}, {
  seo: {
    title: 'Driver Check: hardware check and drivers on CaramOS',
    description: 'CaramOS Driver Check looks at Wi-Fi, sound, graphics, Bluetooth and printers, and installs missing NVIDIA, Broadcom and Canon drivers with a button.',
  },
  navName: 'Driver Check',
  hero: {
    title: 'Driver Check',
    lead: 'See which hardware works and install missing drivers with a button.',
    cta: 'Download CaramOS',
    image: shot('en/driver-check', 'Driver Check: one computer missing its NVIDIA driver, with an install button, and one with every driver in place (sample hardware)'),
  },
  sections: [
    { id: 'try-first', title: 'Try before installing', lead: 'Start CaramOS from USB and open Driver Check to see whether your computer works with it.', image: shot('en/drivers-ok', 'Driver Check says every driver is in place (sample hardware)') },
    { id: 'printers', title: 'Canon printer drivers', lead: 'Plug in a Canon LBP2900, LBP6300dn and others, then click Install the printer driver.', image: shot('en/printers', 'Driver Check found a Canon LBP2900 (sample hardware)'), link: ['See supported printers →', '/en/printers/'] },
  ],
  faq: {
    title: 'Questions',
    items: [
      ['How do I install a Wi-Fi driver offline?', 'Plug in a network cable, or connect a phone by USB and share its connection. Driver Check shows each step.'],
      ['Does trying it from USB affect Windows?', 'No. The disk changes only once you choose to install.'],
      ['Can I check many computers?', 'Yes. Click Save report on each one to get a file per computer.'],
      ['What if something still fails?', 'Click Ask for help in the window to reach the Vietnam Linux Family community.'],
    ],
  },
});

const helpdesk = page({
  seo: {
    title: 'Góp ý & hỗ trợ: hỗ trợ CaramOS ngay trên máy',
    description: 'Bấm dấu ? trên thanh tác vụ của CaramOS để nhờ giúp đỡ, báo lỗi hay góp ý. Cộng đồng Vietnam Linux Family trả lời bằng tiếng Việt, miễn phí.',
  },
  navName: 'Góp ý & hỗ trợ',
  hero: {
    title: 'Góp ý & hỗ trợ',
    lead: 'Bấm dấu ? trên thanh tác vụ để nhờ giúp đỡ, báo lỗi hoặc góp ý. Miễn phí.',
    cta: 'Tải CaramOS',
    image: shot('ho-tro', 'Cửa sổ Góp ý & hỗ trợ với ba mục Nhờ giúp đỡ, Báo lỗi, Góp ý và ô mô tả vấn đề'),
  },
  sections: [
  ],
  faq: {
    title: 'Câu hỏi thường gặp',
    items: [
      ['Ai trả lời?', 'Đội CaramOS và thành viên cộng đồng Vietnam Linux Family, bằng tiếng Việt.'],
      ['Xem câu trả lời ở đâu?', 'Máy báo khi có người trả lời. Các yêu cầu đã gửi nằm trong menu của dấu ?.'],
      ['Gửi kèm ảnh, video được không?', 'Được. Ảnh có thể làm mờ chỗ riêng tư, video tối đa 1 phút.'],
      ['Máy gửi kèm thông tin gì?', 'Chỉ khi bạn đồng ý, máy gửi thông tin phần cứng, đã bỏ tên người dùng, tên máy và địa chỉ IP.'],
      ['Máy chưa nhận được CaramOS mới thì sao?', 'Phần lớn trường hợp bạn tự xử lý được trong vài phút.', ['Xem từng trường hợp →', '/huong-dan/cap-nhat/']],
      ['Không mở được máy thì hỏi ở đâu?', 'Hỏi trong nhóm Facebook, Telegram hoặc Discord của cộng đồng.', ['Xem các nhóm →', '/cong-dong/']],
    ],
  },
}, {
  seo: {
    title: 'Feedback & Help: CaramOS support on your desktop',
    description: 'Click the ? on the CaramOS taskbar to ask for help, report a bug or suggest something. Your message goes to the people who make CaramOS, free of charge.',
  },
  navName: 'Feedback & Help',
  hero: {
    title: 'Feedback & Help',
    lead: 'Click the ? on the taskbar to ask for help, report a bug or share an idea. Free.',
    cta: 'Download CaramOS',
    image: shot('en/feedback-help', 'The Feedback & Help window next to a list of answered requests'),
  },
  sections: [
  ],
  faq: {
    title: 'Questions',
    items: [
      ['Who answers?', 'The CaramOS team and members of the Vietnam Linux Family community. Most of them speak Vietnamese; write in English if you like.'],
      ['Where do I see the answers?', 'You get a notification. Your requests are listed in the ? menu.'],
      ['Can I attach pictures or video?', 'Yes. Blur private parts of a picture; videos can be up to 1 minute.'],
      ['What does my computer send?', 'Hardware details, only if you agree, without your user name, computer name or IP address.'],
      ['My computer does not get the new CaramOS. What now?', 'You can usually sort it out yourself in a few minutes.', ['Find your case →', '/en/guide/updates/']],
      ['What if my computer does not start?', 'Ask in the community’s Facebook, Telegram or Discord groups.', ['See the groups →', '/en/community/']],
    ],
  },
});

const updates = page({
  seo: {
    title: 'CaramOS tự động cập nhật, không phải cài lại máy',
    description: 'CaramOS tự tải và cài bản mới, dữ liệu và ứng dụng giữ nguyên. Bản vá bảo mật tới năm 2029.',
  },
  navName: 'Tự động cập nhật',
  hero: {
    title: 'Tự động cập nhật',
    lead: 'Máy tự tải và cài bản mới. Dữ liệu, ứng dụng và cài đặt giữ nguyên.',
    cta: 'Tải CaramOS',
    image: shot('cap-nhat', 'Trung tâm cập nhật báo CaramOS đã được cập nhật, hai mục Tự động cập nhật và Tự cài bản vá hệ thống đang bật'),
  },
  sections: [
  ],
  faq: {
    title: 'Câu hỏi thường gặp',
    items: [
      ['Máy cập nhật khi nào?', 'Lúc nửa đêm và khoảng 15 phút sau khi mở máy. Pin yếu hoặc dùng mạng từ điện thoại thì máy hoãn lại.'],
      ['Máy có tự khởi động lại không?', 'Không. Cần khởi động lại thì máy báo, bạn chọn lúc nào tiện.'],
      ['Tắt tự động cập nhật được không?', 'Được, trong Trung tâm cập nhật.'],
      ['Máy chạy bản cũ thì sao?', 'Từ bản 1.5.0, máy tự cập nhật. Bản cũ hơn thì mở Trung tâm cập nhật và bấm Cập nhật.', ['Cách nâng cấp bản cũ →', '/#hoi-5']],
      ['Có bản mới mà máy chưa nhận được?', 'Tìm trường hợp giống máy bạn rồi làm theo từng bước.', ['Khi máy chưa nhận được CaramOS mới →', '/huong-dan/cap-nhat/']],
      ['Có gì trong các bản cập nhật?', 'Mỗi bản đều có ghi chú thay đổi.', ['Xem có gì mới →', '/co-gi-moi/']],
    ],
  },
}, {
  seo: {
    title: 'CaramOS updates itself, with nothing to reinstall',
    description: 'CaramOS downloads and installs new versions on its own. Files, apps and settings stay put. Security fixes until 2029.',
  },
  navName: 'Automatic updates',
  hero: {
    title: 'Automatic updates',
    lead: 'New versions download and install themselves. Files, apps and settings stay put.',
    cta: 'Download CaramOS',
    image: shot('en/updates', 'The Update Center: CaramOS is up to date, with automatic updates and system fixes switched on'),
  },
  sections: [
  ],
  faq: {
    title: 'Questions',
    items: [
      ['When does it update?', 'At midnight and about 15 minutes after a start. It waits on low battery or a phone’s connection.'],
      ['Does it restart by itself?', 'No. It tells you when a restart is needed, and you pick the time.'],
      ['Can I turn it off?', 'Yes, in the Update Center.'],
      ['What about an old version?', '1.5.0 and later update themselves. On older ones, open the Update Center and click Update.', ['How to upgrade →', '/en/#hoi-5']],
      ['There is a new version, but my computer does not get it?', 'Look for what your screen shows, then follow the steps.', ['When a computer does not get the new CaramOS →', '/en/guide/updates/']],
      ['What is in each update?', 'Every version has release notes.', ['See what’s new →', '/en/whats-new/']],
    ],
  },
});

export const partPages = { looks, drivers, helpdesk, updates };
