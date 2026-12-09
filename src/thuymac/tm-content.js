// Words for the parts of the home page that only the ink-wash (thủy mặc) design has: the hero's hint, the journey
// diagram, the step bar, the card that follows one computer down the page, and the drawn cards. Every fact here is
// also on the page or in the release notes; nothing new is claimed.
export const tm = {
  vi: {
    hint: ['kéo để xoay trống', 'hoặc cuộn trang'],
    drumTitle: 'Mặt trống đồng Đông Sơn, quả khế CaramOS ở giữa, chim Lạc bay quanh',
    seal: 'Bước',
    journey: {
      eyebrow: 'Cách hoạt động',
      title: ['Từ lúc cắm USB', 'đến máy dùng hằng ngày'],
      lead: 'Bạn chạy thử từ USB hoặc cài luôn, có bản cho máy 2 GB và bản cho máy từ 4 GB RAM. Đăng nhập là gõ được tiếng Việt, còn bản mới thì máy tự cài trong lúc bạn làm việc.',
      inputsLabel: 'Máy của bạn',
      // [label, edition lane]: 0 is Cinnamon, 1 is Xfce
      inputs: [['Máy từ 4 GB RAM', 0], ['Máy cũ 2 GB RAM', 1], ['Phòng máy trường học', 1]],
      lanes: ['Cinnamon', 'Xfce'],
      steps: [
        ['Cài từ USB', 'Chạy thử được trước khi cài'],
        ['Gõ tiếng Việt', 'Đăng nhập là gõ được ngay'],
        ['Driver, máy in', 'Thiếu driver thì bấm một nút'],
        ['Ứng dụng', 'Zalo, Chrome, bộ văn phòng'],
        ['Tự cập nhật', 'Bản mới tự cài lúc bạn làm việc'],
        ['Góp ý & hỗ trợ', 'Cộng đồng trả lời bằng tiếng Việt'],
      ],
      groups: ['Ngày đầu, làm một lần', 'Những ngày sau đó'],
      loop: 'Lỗi bạn báo thành bản sửa ở lần cập nhật sau',
    },
    bar: ['Bản cài', 'Tiếng Việt', 'Máy in', 'Ứng dụng', 'Cập nhật', 'Hỗ trợ'],
    machine: 'Máy văn phòng · 4 GB RAM',
    states: ['Đã cài bản Cinnamon từ USB', 'Lotus bật sẵn, đang gõ Telex', 'Đã cài driver máy in Canon', 'Đã cài Zalo và ONLYOFFICE', 'Tự cập nhật lúc làm việc', 'Cộng đồng trả lời bằng tiếng Việt'],
    typing: { card: 'Bộ gõ Lotus', mode: 'Telex', keysLabel: 'Bạn gõ', outLabel: 'Ra chữ', why: 'Vì sao', whyText: 'Lotus bật sẵn ngay cả khi chạy thử từ USB, chưa cài vào máy.', switchLabel: 'Ctrl + Shift', switchText: 'gõ tiếng Anh, chữ V thành chữ A' },
    driver: {
      card: 'Kiểm tra driver',
      rows: [['Wi-Fi', 'Đã có driver'], ['Âm thanh', 'Đã có driver'], ['Đồ họa NVIDIA', 'Có driver khuyên dùng'], ['Máy in Canon LBP2900', 'Máy in chưa có driver']],
      install: 'Cài driver', installing: 'Đang cài…', done: 'Đã cài',
    },
    update: { card: 'Tự động cập nhật', on: 'Đang bật', strip: 'Các bản đã về máy', current: 'đang dùng' },
    help: { card: 'Góp ý & hỗ trợ', ask: 'Bạn cần giúp gì?', sample: 'Máy in Canon báo lỗi khi in nhiều trang.', attach: 'Gửi kèm thông tin phần cứng, đã bỏ tên máy và địa chỉ IP', send: 'Gửi', reply: 'Cộng đồng Vietnam Linux Family trả lời bằng tiếng Việt' },
  },
  en: {
    hint: ['drag to turn the drum', 'or scroll the page'],
    drumTitle: 'The face of a Đông Sơn bronze drum, with the CaramOS starfruit at the centre and Lạc birds around it',
    seal: 'Step',
    journey: {
      eyebrow: 'How it works',
      title: ['From plugging in a USB', 'to the computer you use every day'],
      lead: 'Try it from USB or install it straight away, with one edition for 2 GB computers and one for 4 GB and up. Vietnamese typing works as soon as you log in, and new versions install themselves while you work.',
      inputsLabel: 'Your computer',
      inputs: [['4 GB of RAM or more', 0], ['Old PC with 2 GB', 1], ['School computer lab', 1]],
      lanes: ['Cinnamon', 'Xfce'],
      steps: [
        ['Install from USB', 'Try it before you install'],
        ['Vietnamese typing', 'Works as soon as you log in'],
        ['Drivers, printers', 'One click for a missing driver'],
        ['Apps', 'Zalo, Chrome, office suites'],
        ['Updates', 'New versions install while you work'],
        ['Feedback & help', 'The community answers in Vietnamese'],
      ],
      groups: ['Day one, done once', 'Every day after'],
      loop: 'What you report becomes a fix in a later update',
    },
    bar: ['Edition', 'Vietnamese', 'Printers', 'Apps', 'Updates', 'Help'],
    machine: 'Office PC · 4 GB RAM',
    states: ['Cinnamon installed from USB', 'Lotus on, typing Telex', 'Canon printer driver installed', 'Zalo and ONLYOFFICE installed', 'Updating while you work', 'The community answers in Vietnamese'],
    typing: { card: 'Lotus input method', mode: 'Telex', keysLabel: 'You type', outLabel: 'You get', why: 'Why', whyText: 'Lotus is on even in the live session from USB, before you install.', switchLabel: 'Ctrl + Shift', switchText: 'types English, the V turns into an A' },
    driver: {
      card: 'Driver Check',
      rows: [['Wi-Fi', 'Driver in place'], ['Sound', 'Driver in place'], ['NVIDIA graphics', 'Recommended driver available'], ['Canon LBP2900 printer', 'Printer has no driver']],
      install: 'Install driver', installing: 'Installing…', done: 'Installed',
    },
    update: { card: 'Automatic updates', on: 'On', strip: 'Versions that arrived', current: 'in use' },
    help: { card: 'Feedback & help', ask: 'What do you need help with?', sample: 'My Canon printer fails on long jobs.', attach: 'Attach hardware details, without the computer name or IP address', send: 'Send', reply: 'The Vietnam Linux Family community answers in Vietnamese' },
  },
};
