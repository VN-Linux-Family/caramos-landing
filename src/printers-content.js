// The printers page (/may-in/, /en/printers/; page 'printing' in routes.js, since copy.printers is the home page's
// printer section), in Vietnamese and English. content.js adds it to copy.vi and copy.en as `printing`, before its
// typography pass; the home page's printer section (#printers), its printer question and the footer link here.
//
// Facts, checked on 7/12/2026 against the CaramOS repo (main b3c4ba8) and the CaramOS 1.5.4 ISOs:
// - Driver Check (caramos-ota driver-check): analysis._printers (Canon CAPT printers only: "Máy in chưa có driver" with
//   Cài driver máy in for captdriver models, Cài driver của Canon for Canon's USB models, Nhờ giúp đỡ only for the
//   others; "Máy in chưa kết nối được" when USB fails), knowledge.CAPT_PRINTERS / CAPTDRIVER_MODELS / CAPTDRIVER_WORKS,
//   canon_capt (Canon's driver 2.71, about 120 MB, from Canon after Canon's terms), ui/canon.ask_network_printer
//   (Thêm máy in…: model + IPv4), notify (the plug-in notification, Xem chi tiết), the caramos-ota vi.po wording.
//   Offline, only the Broadcom Wi-Fi driver installs from the USB stick: printer drivers need the network.
// - Print Queue: usr/bin/caramos-print-queue + caramos-print-queue.desktop (both editions, menu "Hàng đợi in"),
//   the Cinnamon applet caramos-printers@caramos (printer + number of jobs while jobs wait), CaramOS 1.5.4.4.
//   Screenshots from CaramOS PR #116 (VM, 5/12/2026).
// - Drivers that come with both editions (casper/filesystem.manifest of CaramOS-1.5.4-cinnamon/xfce): hplip,
//   printer-driver-hpcups, printer-driver-brlaser, printer-driver-gutenprint 5.3.4 (PIXMA MG8120 and iP8720 checked
//   on a 1.3.9 VM), printer-driver-splix, printer-driver-foo2zjs, system-config-printer(-udev), ipp-usb,
//   cups-browsed.
// - Tested with emulated printers only (USB/IP LBP2900 emulator: captdriver queue printed a test page; LBP6300:
//   Canon's driver installed and set up, the print chain ran without errors). No real CAPT printer yet: the page says
//   so. Canon's terms allow personal, non-commercial use only.
// The Vietnamese page's pictures: a CaramOS 1.6.0 VM, 23/12/2026; Driver Check with a made-up LBP2900, Print Queue with
// two queues that lead nowhere. The model lists and drivers are the same in the v1.6.0 source.
// The Driver Check pictures of the English page are drawn by the real Driver Check window (caramos-ota main) with a made-up LBP2900, the
// way its demo mode draws other hardware; the network dialog is the same window's Thêm máy in….
const shots = '/assets/screenshots';
// CaramOS 1.6.0 windows on its wallpaper, all the same size (public/assets/shots, each with an -800w copy for phones).
const shot = (name, alt) => [`/assets/shots/${name}.webp`, alt, 1600, 1000];
const anchors = { map: 'so-do', usb: 'canon-cam-usb', lan: 'canon-qua-mang', others: 'may-in-khac', queue: 'hang-doi-in', limits: 'chua-kiem-chung', faq: 'hoi-dap' };

// counts: { usb, lan }, the number of Canon CAPT models over USB and over the network (content.js's lists).
export function printersCopy(links, counts) {
  return {
    vi: {
      seo: {
        title: 'Máy in trên Linux: cài máy in Canon LBP2900 trên CaramOS',
        description: 'Cài máy in trên Linux có khó không? Trên CaramOS, cắm máy in Canon LBP2900, LBP6300dn vào là có nút cài driver. Lệnh in bị kẹt thì hủy trong Hàng đợi in.',
      },
      // The breadcrumb's name for this page (the menu's Máy in goes to the home page's section).
      navName: 'Máy in',
      anchors,
      // Each language is written on its own and kept short, like parts-content.js (owner, 22/12/2026).
      hero: {
        title: 'Máy in trên Linux',
        lead: 'Cắm máy in Canon vào, bấm một nút là cài driver. Nhiều máy in HP, Brother, Epson có sẵn driver.',
        status: ['Mới thử với máy in giả lập.', 'Bọn mình chưa thử với máy in Canon thật.'],
        cta: 'Tải CaramOS',
        link: ['Lệnh in bị kẹt? ↓', `#${anchors.queue}`],
        image: shot('may-in', 'Kiểm tra driver tìm thấy máy in Canon LBP2900 chưa có driver và hiện nút Cài driver máy in (phần cứng mẫu)'),
      },
      map: {
        title: 'Cách cài từng loại máy in',
        lead: 'Tìm loại máy in của bạn, rồi đi theo mũi tên.',
      },
      usb: {
        id: anchors.usb,
        title: 'Canon cắm USB',
        lead: 'Cắm máy in, bật lên. Kiểm tra driver báo máy in chưa có driver, bạn bấm nút cài rồi in.',
        groups: [
          ['Driver của Canon', 'Đồng ý điều khoản của Canon, máy tự tải khoảng 120 MB.'],
          ['captdriver, mã nguồn mở', 'Tải từ kho của CaramOS.'],
        ],
        models: 'mẫu',
        experimental: 'thử nghiệm',
        unsupported: 'Chưa hỗ trợ LBP810, LBP3600, LBP5200.',
      },
      lan: {
        id: anchors.lan,
        title: 'Canon trong mạng văn phòng',
        lead: 'Mở Kiểm tra driver, bấm Thêm máy in…, chọn mẫu máy rồi nhập địa chỉ IP.',
        image: shot('may-in-mang', 'Hộp thoại Thêm máy in Canon trong mạng: chọn mẫu Canon LBP6300dn và nhập địa chỉ IP'),
        listTitle: 'Dùng driver của Canon',
      },
      others: {
        title: 'HP, Brother, Epson, Canon PIXMA',
        lead: 'Nhiều mẫu cắm vào là in được. Chưa thấy máy in thì mở Máy in trong menu, bấm Thêm.',
        drivers: [
          ['HP', 'Driver HPLIP của HP.'],
          ['Brother', 'Driver brlaser, cho nhiều máy in laser đen trắng.'],
          ['Epson, Canon PIXMA', 'Driver Gutenprint, cho nhiều máy in phun.'],
        ],
        more: 'CaramOS có cả driver SpliX cho máy in laser Samsung, Xerox.',
      },
      queue: {
        id: anchors.queue,
        title: 'Hàng đợi in',
        lead: 'In nhầm máy hay lệnh in bị kẹt thì bấm chuột phải để hủy, hoặc chuyển sang máy in khác.',
        image: shot('hang-doi-in', 'Hàng đợi in: bấm chuột phải vào một lệnh in của Canon LBP2900, chọn Di chuyển tới HP LaserJet P1102'),
      },
      faq: {
        title: 'Câu hỏi thường gặp',
        items: [
          ['Máy in Canon LBP2900 có dùng được trên Linux không?', 'Được. Cắm LBP2900 vào, bấm Cài driver máy in, CaramOS cài captdriver rồi tự thêm máy in. Bọn mình mới thử với máy giả lập, chưa thử với máy thật. Bạn có máy thì thử giúp và báo lại nhé.', ['Báo kết quả trên GitHub', links.issues]],
          ['Cài driver có cần mạng không?', 'Có. Driver tải về lúc cài, nên máy phải vào được mạng.'],
          ['Công ty dùng driver của Canon được không?', 'Điều khoản của Canon chỉ cho dùng vào mục đích cá nhân, phi thương mại. Công ty nên đọc kỹ trước khi bấm đồng ý.'],
          ['Làm sao biết địa chỉ IP của máy in?', 'Hỏi người lo mạng ở văn phòng, hoặc in trang cấu hình mạng từ máy in. Nên đặt địa chỉ cố định cho máy in.'],
          ['Máy báo “Máy in chưa kết nối được”?', 'Cắm cáp sang cổng USB khác, đừng cắm qua bộ chia. Vẫn bị thì đổi cáp, rồi tắt máy in bật lại.'],
          ['Máy in của tôi không có trong danh sách?', 'Danh sách trên chỉ gồm máy in laser Canon dùng CAPT, loại khác thì thêm trong mục Máy in. Máy in Canon dùng UFR II phải tự cài driver của Canon. Chưa in được thì bấm Góp ý & hỗ trợ để hỏi.', ['Xem Góp ý & hỗ trợ', '/gop-y-ho-tro/']],
          ['Nhiều máy dùng chung một máy in thì sao?', 'Thêm máy in trên từng máy. Công ty dùng CaramOS Doanh nghiệp thì đặt một lần cho cả công ty hoặc từng phòng ban.', ['Xem CaramOS Doanh nghiệp', '/doanh-nghiep/']],
        ],
        ids: [anchors.limits],
      },
      home: {
        link: 'Xem hướng dẫn dùng máy in trên CaramOS',
      },
    },
    en: {
      seo: {
        title: 'Printers on Linux: set up a Canon LBP2900 on CaramOS',
        description: 'Is setting up a printer on Linux hard? On CaramOS, plug in a Canon LBP2900 or LBP6300dn and a button installs the driver. Stuck print jobs are cancelled in Print Queue.',
      },
      navName: 'Printers',
      anchors,
      hero: {
        title: 'Printers on Linux',
        lead: 'Plug in a Canon laser printer and one click installs its driver. Many HP, Brother and Epson printers already have theirs.',
        status: ['Tried with emulated printers only.', 'We have not tried a real Canon printer yet.'],
        cta: 'Download CaramOS',
        link: ['A print job is stuck? ↓', `#${anchors.queue}`],
        image: shot('en/printers', 'Driver Check found a Canon LBP2900 without a driver and shows an Install the printer driver button (sample hardware)'),
      },
      map: {
        title: 'How each kind of printer is set up',
        lead: 'Find your kind of printer, then follow the arrows.',
      },
      usb: {
        id: anchors.usb,
        title: 'Canon over USB',
        lead: 'Plug the printer in and turn it on. Driver Check says it has no driver; click the install button, then print.',
        groups: [
          ['Canon’s driver', 'Agree to Canon’s terms, and the computer downloads about 120 MB.'],
          ['captdriver, open source', 'Comes from the CaramOS repository.'],
        ],
        models: 'models',
        experimental: 'experimental',
        unsupported: 'Not supported yet: LBP810, LBP3600, LBP5200.',
      },
      lan: {
        id: anchors.lan,
        title: 'Canon on the office network',
        lead: 'Open Driver Check, click Add printer…, pick the model and type its IP address.',
        image: shot('en/printer-network', 'The Add a Canon printer on the network dialog: the model Canon LBP6300dn, and a field for the printer’s address'),
        listTitle: 'With Canon’s driver',
      },
      others: {
        title: 'HP, Brother, Epson, Canon PIXMA',
        lead: 'Many models print as soon as you plug them in. If yours does not show up, open Printers from the menu and click Add.',
        drivers: [
          ['HP', 'HP’s own HPLIP driver.'],
          ['Brother', 'The brlaser driver, for many black-and-white lasers.'],
          ['Epson, Canon PIXMA', 'The Gutenprint driver, for many inkjets.'],
        ],
        more: 'CaramOS also has the SpliX driver for Samsung and Xerox lasers.',
      },
      queue: {
        id: anchors.queue,
        title: 'Print Queue',
        lead: 'Sent a job to the wrong printer, or is it stuck? Right-click it to cancel, or move it to another printer.',
        image: shot('en/print-queue', 'Print Queue: right-clicking a job of the Canon LBP2900 and choosing Move To, HP LaserJet P1102'),
      },
      faq: {
        title: 'Common questions',
        items: [
          ['Does the Canon LBP2900 work on Linux?', 'Yes. Plug it in and click Install the printer driver; CaramOS installs captdriver and adds the printer. We have tried this with an emulated printer, not a real one. If you have one, please try it and tell us.', ['Tell us on GitHub', links.issues]],
          ['Does installing a driver need the internet?', 'Yes. The driver is downloaded when you install it.'],
          ['Can a company use Canon’s driver?', 'Canon’s terms allow personal, non-commercial use only. Read them before you agree.'],
          ['How do I find the printer’s IP address?', 'Ask whoever looks after the office network, or print the network settings page from the printer. Give the printer a fixed address.'],
          ['It says “The printer is not connected properly”?', 'Plug the cable into another USB port, not through a hub. If it stays, try another cable, then turn the printer off and on.'],
          ['My printer is not on the lists?', 'The lists are Canon CAPT lasers only; add any other printer from Printers. Canon UFR II lasers need Canon’s UFR II driver, which you install yourself. Still not printing? Ask through Feedback & Help.', ['See Feedback & Help', '/en/feedback-help/']],
          ['Many computers, one printer?', 'Add the printer on each computer. With CaramOS Business, set it once for the whole company or a department.', ['See CaramOS Business', '/en/business/']],
        ],
        ids: [anchors.limits],
      },
      home: {
        link: 'See how printers work on CaramOS',
      },
    },
  };
}
