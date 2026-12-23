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
      // Written on its own and kept short, like parts-content.js (owner, 22/12/2026): PrintersPage.jsx draws the blocks with
      // a `short` page here. The English has the earlier, longer blocks.
      short: true,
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
        pain: 'A Canon printer: an afternoon on forums',
        title: 'Canon printers on Linux: plug in, click install',
        lead: 'Canon laser printers such as the LBP2900 or LBP6300dn speak Canon’s own printer language, so on Linux you usually hunt for a driver and type commands. On CaramOS, plug the printer in and Driver Check speaks up at once; one click installs the driver. Many HP, Brother and Epson printers already have their drivers.',
        status: ['Said up front:', 'we have tried this with emulated printers only. The drivers install and the printers get set up, and the emulated LBP2900 prints a test page. Not yet with a real Canon printer.'],
        cta: 'Download CaramOS',
        link: 'Stuck print job? See how to cancel it',
        image: ['/assets/shots/en/printers.webp', 'Driver Check reports that the Canon LBP2900 printer has no driver, with an Install the printer driver button'],
        caption: 'A Canon LBP2900 with no driver: Driver Check lists it under To do; click Install the printer driver.',
        facts: [
          ['Canon CAPT printers', `${counts.usb} models over USB, ${counts.lan} over the network`],
          ['Stuck print jobs', 'open Print Queue to cancel them or move them to another printer'],
          ['Both editions', 'Cinnamon and Xfce both have Driver Check and Print Queue'],
        ],
      },
      map: {
        title: 'From plugging the printer in to paper in the tray',
        lead: 'Follow the branch your printer is on.',
      },
      usb: {
        title: 'Canon printers over USB: plug in, install, print',
        lead: 'Without a CAPT driver, a Canon laser printer prints nothing. Driver Check recognises them the moment you plug in the USB cable.',
        steps: [
          ['Plug the printer in and turn it on', 'A “The printer has no driver” notification comes up. Click View details to open Driver Check.'],
          ['Click the install button', 'The LBP2900, LBP3010 and a few others use captdriver, an open-source driver: click Install the printer driver. Models such as the LBP6300dn and LBP3300 only work with Canon’s driver: click Install Canon’s driver, agree to Canon’s terms, and the computer downloads about 120 MB from Canon’s website. Type your password when asked.'],
          ['Print', 'Pick the new printer when you print. It keeps working after a replug or a restart.'],
        ],
        listTitle: 'Canon USB printers Driver Check installs',
        canonGroup: 'Canon’s driver',
        captGroup: 'captdriver, open source',
        models: 'models',
        experimental: 'experimental',
        unsupported: 'Not supported: LBP810, LBP3600, LBP5200. Driver Check still recognises them and offers Ask for help, to ask the community.',
        usbErrorTitle: 'It says “The printer is not connected properly”?',
        usbError: 'The computer sees the printer but cannot talk to it over USB. Plug the cable into another USB port, best one at the back and not through a hub. If it happens again, try another cable, then turn the printer off and on.',
      },
      lan: {
        title: 'Canon printers on the office network',
        lead: 'Canon printers on a network cable, such as the LBP6300dn, also install from Driver Check. All you need is the printer’s IP address.',
        steps: [
          ['Open Driver Check', 'Open the menu and search for “Driver Check”.'],
          ['Click Add printer…', 'It is at the end of the hardware list. Pick the printer model and type its IP address, for example 192.168.1.50.'],
          ['Agree to Canon’s terms', 'Driver Check downloads Canon’s driver, installs it and sets up a new printer. Pick that printer when you print.'],
        ],
        tipTitle: 'Don’t know the printer’s IP address?',
        tip: 'Ask whoever looks after the office network, or print the network settings page from the printer itself (its manual says how). A printer that gets a new address every day needs a fixed one.',
        figure: [`${shots}/may-in-mang-lan-en.webp`, 'The Add a Canon printer on the network dialog: pick the model, type the IP address', 'Add printer…: pick the model, type the IP address and click Continue.', 546, 381],
        listTitle: 'Canon network printers Driver Check installs',
      },
      others: {
        title: 'HP, Brother, Epson and Canon PIXMA inkjet printers',
        lead: 'These printers do not use CAPT. CaramOS comes with the driver collections Ubuntu and Linux Mint use, so many models work once plugged in.',
        drivers: [
          ['HP', 'HP’s own HPLIP drivers.'],
          ['Brother', 'brlaser, for many Brother black-and-white lasers.'],
          ['Epson, Canon PIXMA', 'Gutenprint, for many inkjets, such as the Canon PIXMA MG8120 and PIXMA iP8720.'],
        ],
        more: 'There is also SpliX for Samsung and Xerox lasers, and foo2zjs for some older lasers.',
        steps: [
          ['Plug the printer in and turn it on', 'A USB printer CaramOS has a driver for is added by the system a moment after you plug it in.'],
          ['No printer yet?', 'Open Printers from the menu, click Add, pick your printer, then the make and model if asked.'],
        ],
        note: 'We have not tried every model. If yours does not print, click Feedback & Help (the question mark at the right of the taskbar). The request carries a printer log, without serial numbers or document names.',
      },
      queue: {
        title: 'Wrong printer, stuck job: open Print Queue',
        lead: 'A job sent to a printer that is off or not plugged in waits there, even after you printed on another printer. Print Queue shows the jobs of every printer in one window.',
        steps: [
          ['Open Print Queue', 'Open the menu and search for “Print Queue”. On the Cinnamon edition, while jobs wait, a printer with the number of jobs shows next to the clock; clicking it opens Print Queue too.'],
          ['Cancel a job', 'Right-click the job and choose Cancel.'],
          ['Or print it elsewhere', 'Right-click, choose Move To and pick another printer. No need to print again.'],
        ],
        figures: [
          [`${shots}/hang-doi-in-thanh-tac-vu.webp`, 'The Cinnamon taskbar: a printer and the number 2 next to the clock, with the tooltip 2 print jobs are waiting (Vietnamese interface)', 'Cinnamon edition: while jobs wait, a printer and their number show next to the clock (Vietnamese interface).', 970, 160],
          [`${shots}/hang-doi-in-cua-so.webp`, 'The Print Queue window with two jobs on two printers (Vietnamese interface)', 'Print Queue: the jobs of every printer in one window.', 738, 232],
          [`${shots}/hang-doi-in-di-chuyen.webp`, 'Right-clicking a print job: Cancel, Move To another printer (Vietnamese interface)', 'Right-click a job to cancel it or move it to another printer.', 740, 435],
        ],
        note: 'Since CaramOS 1.5.4.4, on both the Cinnamon and Xfce editions.',
      },
      limits: {
        title: 'What we have not checked yet',
        lead: 'Said plainly, to save you time:',
        items: [
          'We have no real Canon CAPT printer to try. Installing the drivers and setting up the printers have run against emulated printers only, and the test page against an emulated LBP2900. If you have an LBP2900, an LBP6300dn or another model on the lists, please try it and tell us.',
          'According to the captdriver developers, the LBP3000, LBP3100 and LBP6000 are still experimental.',
          'Canon’s terms allow its driver for personal, non-commercial use only. Companies should read them before agreeing.',
          'Canon UFR II lasers need Canon’s UFR II driver. CaramOS does not set that driver up.',
          'The printer and job count next to the clock are on the Cinnamon edition only. On Xfce, open Print Queue from the menu.',
        ],
        report: ['Report what you found on GitHub', links.issues],
      },
      faq: {
        title: 'Printer questions',
        items: [
          ['Does the Canon LBP2900 work on Linux?', 'Yes. On CaramOS, plug in the LBP2900 and Driver Check reports that the printer has no driver. Click Install the printer driver: CaramOS installs captdriver, an open-source driver, and sets the printer up. We have tried it with an emulated printer, not yet a real one.'],
          ['Does installing a printer driver need the internet?', 'Yes. captdriver comes from CaramOS’s software repository and Canon’s driver from Canon’s website (about 120 MB), so the computer must be online while it installs.'],
          ['My printer is not on the lists?', 'The lists on this page are Canon CAPT laser printers only. Other printers use the drivers that come with CaramOS and are added from Printers. If yours still does not print, ask through Feedback & Help.'],
          ['Many computers, one printer in the office?', 'Add a network printer on each computer as above. Companies on CaramOS Business set printers once on the admin computer, for the whole company or for each department.', ['See CaramOS Business', '/en/business/']],
          ['The job printed, but it is still in the queue?', 'Open Print Queue (search the menu for “Print Queue”), right-click the job and choose Cancel, or Move To another printer.'],
        ],
      },
      home: {
        link: 'See how printers work on CaramOS',
      },
    },
  };
}
