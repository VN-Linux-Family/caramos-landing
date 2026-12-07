// The diagrams of the Education, Business, Digital signatures and Printers pages, as data. FeatureDiagram (App.jsx) draws each one as an SVG on
// wide screens and as a list on phones, both from this file. How to edit them: README.md, "Sửa sơ đồ".
//
// Coordinates are in the diagram's own units: `size` is [width, height] and the SVG scales to the page.
//   groups  a tinted area with a label at its top left: { id, x, y, w, h, label: { vi, en } }
//   nodes   a box: { id, x, y, w, title: { vi, en }, lines: { vi: [...], en: [...] }, group, tone, stack, list }
//           Its height follows its text. A title or a line never wraps by itself: one string is one line.
//           tone 'strong' is the deep green box, 'start' the box to read first (green outline), 'note' a pale box
//           with no outline (a side note), 'outside' a dashed one (an app by others), 'no' a pale amber one (what
//           does not work yet); stack: 2 draws two cards behind it, for "many computers".
//           list: true when each line is an item of its own (the outline then lists them instead of joining them
//           into one sentence).
//   edges   an arrow: { from, to, label: { vi: [...], en: [...] }, both, shift, via, side, dy }; label may be left out
//           from/to are node or group ids. The arrow runs straight when the two boxes face each other.
//           shift moves a straight arrow sideways (two arrows between the same boxes).
//           via lists corner points [x, y] for a bent arrow; the first and last legs meet the boxes straight on.
//           The label sits on the longest leg (leg: 0, 1… picks another): above a horizontal leg (side 'below'
//           to put it under), right of a vertical leg (side 'left'); dy nudges it up or down.
//   outline the order of the boxes and areas (ids) in the phone version; without it, top to bottom.
// `yarn build` prints a warning when a line looks wider than its box, in either language.
import { typeset } from './content.js';

export const diagrams = {
  education: {
    size: [960, 556],
    title: {
      vi: 'Sơ đồ một phòng máy CaramOS',
      en: 'Diagram of a CaramOS computer lab',
    },
    summary: {
      vi: 'Máy giáo viên và máy học sinh cùng mạng LAN của trường, nối với nhau qua công cụ Phòng máy. App Center cài phần mềm học tập lên máy học sinh. Bản cập nhật CaramOS về qua mạng. Bản Xfce chạy trên máy 2 GB. Góp ý & hỗ trợ gửi câu hỏi tới cộng đồng Vietnam Linux Family.',
      en: 'The teacher’s and the pupils’ computers share the school network and connect through the Computer Lab tool. The App Center installs learning apps on the pupils’ computers. CaramOS updates arrive over the network. The Xfce edition runs on 2 GB computers. Feedback & Help sends questions to the Vietnam Linux Family community.',
    },
    groups: [
      {
        id: 'lab', x: 24, y: 180, w: 912, h: 175,
        label: { vi: 'Phòng máy: các máy cùng mạng dây hoặc Wi-Fi của trường', en: 'The computer lab: every computer on the school’s cable or Wi-Fi' },
      },
    ],
    nodes: [
      {
        id: 'updates', x: 24, y: 24, w: 280,
        title: { vi: 'Bản cập nhật CaramOS', en: 'CaramOS updates' },
        lines: { vi: ['Mỗi máy kiểm tra mỗi ngày'], en: ['Each computer checks daily'] },
      },
      {
        id: 'apps', x: 636, y: 24, w: 300,
        title: { vi: ['App Center,', 'bước Học tập và dạy học'], en: ['App Center:', 'Learning and teaching'] },
        lines: {
          vi: ['GCompris, Tux Paint, Klavaro,', 'KTurtle, Thonny, Scratch 3,', 'GeoGebra, Stellarium'],
          en: ['GCompris, Tux Paint, Klavaro,', 'KTurtle, Thonny, Scratch 3,', 'GeoGebra, Stellarium'],
        },
      },
      {
        id: 'teacher', x: 56, y: 224, w: 300, group: 'lab', tone: 'strong',
        title: { vi: 'Máy giáo viên', en: 'Teacher’s computer' },
        lines: {
          vi: ['Phòng máy cài Veyon', 'hoặc Epoptes (nhẹ hơn)', 'và hiện mã ghép nối 6 số'],
          en: ['Computer Lab sets up Veyon', 'or the lighter Epoptes', 'and shows a 6-digit code'],
        },
      },
      {
        id: 'pupils', x: 604, y: 224, w: 300, group: 'lab', stack: 2,
        title: { vi: 'Máy học sinh', en: 'Pupils’ computers' },
        lines: {
          vi: ['Phòng máy ▸ Máy học sinh', 'tự tìm máy giáo viên', 'trong mạng của trường'],
          en: ['Computer Lab ▸ Student’s', 'computer finds the teacher', 'on the school network'],
        },
      },
      {
        id: 'community', x: 24, y: 420, w: 280,
        title: { vi: ['Cộng đồng', 'Vietnam Linux Family'], en: ['Vietnam Linux', 'Family community'] },
        lines: { vi: ['trả lời câu hỏi, nhận góp ý'], en: ['answers questions'] },
      },
      {
        id: 'xfce', x: 636, y: 420, w: 300,
        title: { vi: 'Bản Xfce', en: 'Xfce edition' },
        lines: {
          vi: ['chạy trên máy 2 GB RAM:', 'khoảng 610 MB sau khi bật,', 'giao diện tiếng Anh như sách'],
          en: ['runs on 2 GB of RAM:', 'about 610 MB after boot,', 'English, like the textbooks'],
        },
      },
    ],
    outline: ['lab', 'apps', 'xfce', 'updates', 'community'],
    edges: [
      {
        from: 'teacher', to: 'pupils', shift: -16,
        label: { vi: ['xem màn hình, gửi tin nhắn,', 'khóa máy, điều khiển'], en: ['watch screens, send messages,', 'lock, take control'] },
      },
      {
        from: 'pupils', to: 'teacher', shift: 16, side: 'below',
        label: { vi: ['nhập mã 6 số để vào lớp'], en: ['type the 6-digit code to join'] },
      },
      {
        from: 'apps', to: 'pupils', dy: -14,
        label: { vi: ['cài bằng một nút'], en: ['one-click installs'] },
      },
      {
        from: 'updates', to: 'lab',
        label: { vi: ['cập nhật qua mạng,', 'không cần cài lại'], en: ['updates over the network,', 'no reinstall'] },
      },
      {
        from: 'lab', to: 'community',
        label: { vi: ['Góp ý & hỗ trợ gửi câu hỏi,', 'báo lỗi kèm ảnh chụp'], en: ['Feedback & Help sends questions', 'and bug reports'] },
      },
      {
        from: 'xfce', to: 'lab', side: 'left',
        label: { vi: ['cài trên máy 2 GB'], en: ['installed on 2 GB computers'] },
      },
    ],
  },

  business: {
    size: [960, 732],
    title: {
      vi: 'Sơ đồ CaramOS Doanh nghiệp trong một văn phòng',
      en: 'Diagram of CaramOS Business in an office',
    },
    summary: {
      vi: 'Người quản trị bật các nhóm thiết lập trên máy quản lý. Thiết lập có chữ ký tới máy nhân viên, cho cả công ty hoặc từng phòng ban. Máy quản lý còn gửi lệnh tức thì, và hỗ trợ từ xa khi nhân viên đồng ý. Máy nhân viên gửi lại kiểm kê, tình trạng máy và yêu cầu Nhờ IT hỗ trợ. Desktop, Tài liệu và ổ dùng chung nằm trên máy chủ hoặc NAS của công ty. Máy quản lý xuất danh sách tài sản ra Excel, giữ nhật ký thao tác và bản sao lưu.',
      en: 'The admin turns settings groups on at the admin computer. Signed settings reach the staff computers, for the whole company or one department. The admin computer also sends instant actions, and remote help once the employee accepts. Staff computers send back their inventory, their health and Ask IT for help requests. Desktop, Documents and shared drives live on the company’s server or NAS. The admin computer exports an asset list to Excel and keeps an activity log and a backup.',
    },
    groups: [
      { id: 'staff', x: 684, y: 296, w: 252, h: 283, label: { vi: 'Máy nhân viên', en: 'Staff computers' } },
    ],
    nodes: [
      {
        id: 'settings', x: 330, y: 24, w: 300, list: true,
        title: { vi: 'Nhóm thiết lập', en: 'Settings groups' },
        lines: {
          vi: ['Hình nền', 'Trình duyệt, chặn web theo giờ', 'Máy in', 'Wi-Fi công ty', 'USB lưu trữ', 'Lịch tắt, bật máy', 'Ứng dụng bắt buộc, bị cấm', 'Khóa màn hình', 'Tường lửa'],
          en: ['Wallpaper', 'Browser: sites blocked by hour', 'Printers', 'Company Wi-Fi', 'USB storage', 'Power schedule', 'Required and forbidden apps', 'Screen lock', 'Firewall'],
        },
      },
      {
        id: 'admin', x: 24, y: 308, w: 252, tone: 'strong',
        title: { vi: 'Máy quản lý', en: 'Admin computer' },
        lines: {
          vi: ['Một máy CaramOS', 'luôn bật trong giờ làm,', 'ký mọi thiết lập gửi đi'],
          en: ['A CaramOS computer,', 'on during office hours,', 'signs every setting'],
        },
      },
      {
        id: 'accounting', x: 702, y: 340, w: 216, group: 'staff',
        title: { vi: 'Phòng Kế toán', en: 'Accounting' },
        lines: { vi: ['chặn USB lưu trữ'], en: ['USB storage blocked'] },
      },
      {
        id: 'sales', x: 702, y: 417, w: 216, group: 'staff',
        title: { vi: 'Phòng Kinh doanh', en: 'Sales' },
        lines: { vi: ['được mở Facebook'], en: ['Facebook allowed'] },
      },
      {
        id: 'others', x: 702, y: 494, w: 216, group: 'staff',
        title: { vi: 'Các phòng khác', en: 'Other departments' },
        lines: { vi: ['theo thiết lập chung'], en: ['company-wide settings'] },
      },
      {
        id: 'outputs', x: 24, y: 480, w: 290, list: true,
        title: { vi: 'Báo cáo và bản sao lưu', en: 'Reports and backup' },
        lines: {
          vi: ['Danh sách tài sản (Excel)', 'Nhật ký thao tác', 'Bản sao lưu máy quản lý'],
          en: ['The asset list (Excel)', 'An activity log', 'A backup of the admin'],
        },
      },
      {
        id: 'server', x: 684, y: 640, w: 252,
        title: { vi: 'Máy chủ hoặc NAS', en: 'Server or NAS' },
        lines: { vi: ['của công ty'], en: ['of the company'] },
      },
    ],
    outline: ['admin', 'settings', 'staff', 'server', 'outputs'],
    edges: [
      {
        from: 'admin', to: 'settings', via: [[150, 141]],
        label: { vi: ['bật từng nhóm'], en: ['turns groups on'] },
      },
      {
        from: 'settings', to: 'staff', via: [[820, 141]],
        label: { vi: ['thiết lập đã ký,', 'cho cả công ty', 'hoặc từng phòng ban'], en: ['signed settings,', 'for the company', 'or one department'] },
      },
      {
        from: 'admin', to: 'staff', shift: -16,
        label: {
          vi: ['lệnh tức thì (khóa máy, tin nhắn, tắt máy);', 'hỗ trợ từ xa khi nhân viên đồng ý'],
          en: ['instant actions (lock, message, shut down);', 'remote help once the employee accepts'],
        },
      },
      {
        from: 'staff', to: 'admin', shift: 16, side: 'below',
        label: { vi: ['kiểm kê, tình trạng máy;', 'yêu cầu Nhờ IT hỗ trợ'], en: ['inventory and health;', 'Ask IT for help requests'] },
      },
      {
        from: 'admin', to: 'outputs',
        label: { vi: ['xuất ra'], en: ['exports'] },
      },
      {
        from: 'staff', to: 'server', both: true, side: 'left',
        label: { vi: ['Desktop, Tài liệu,', 'ổ dùng chung'], en: ['Desktop, Documents,', 'shared drives'] },
      },
    ],
  },

  // The Digital signatures page (/chu-ky-so/): from what the reader needs to sign to the way to do it on CaramOS
  // today. Every box says only what signing-content.js says, with the same caveats. Columns: the question and two
  // notes (x 24–294), the three tasks (330–574), the ways (604–936); the bent arrows turn at x 312 and 589.
  // tone 'start' marks the question to read first, 'note' the two side notes, 'strong' CaramOS's own app, 'outside'
  // (dashed) an app by others, 'no' what does not work yet.
  signing: {
    size: [960, 880],
    title: {
      vi: 'Sơ đồ: cần ký gì thì dùng gì trên CaramOS',
      en: 'Map: what you need to sign, and how on CaramOS',
    },
    summary: {
      vi: 'Ký file PDF và kiểm tra chữ ký trong file PDF: Ký số CaramOS, mới thử với token giả lập; VGCA_XeOnline của bên ngoài ký PDF bằng token Bit4id theo tác giả. Kê khai thuế, BHXH, hóa đơn: ký số từ xa ít phải cài nhất; Ký số đa năng của FlyGo nói thay được chương trình ký của cổng, chưa thấy ai kiểm chứng; hoặc dùng máy Windows qua Remmina. Ký trong hệ thống quản lý văn bản của cơ quan nhà nước: chưa được trên Linux.',
      en: 'Signing PDF files and checking their signatures: CaramOS Digital Signatures, tried with a software token only; VGCA_XeOnline, by others, signs PDFs with Bit4id tokens, the author says. Tax, social insurance and invoices: remote signing needs the least setup; FlyGo says Ký số đa năng replaces the portals’ signing program, unconfirmed; or use a Windows computer through Remmina. Signing in a state agency’s document management system: not possible on Linux yet.',
    },
    groups: [],
    nodes: [
      {
        id: 'token', x: 24, y: 24, w: 270, tone: 'note',
        title: { vi: 'USB token của bạn', en: 'Your USB token' },
        lines: {
          vi: ['Token ePass2003: Ký số', 'CaramOS cài kèm OpenSC', 'có bản vá để đọc.', 'Longmai, Bit4id, SafeNet:', 'cần thêm driver của hãng.'],
          en: ['ePass2003: CaramOS Digital', 'Signatures brings a patched', 'OpenSC to read it.', 'Longmai, Bit4id, SafeNet:', 'the maker’s driver too.'],
        },
      },
      {
        id: 'need', x: 24, y: 472, w: 270, tone: 'start',
        title: { vi: ['Bạn cần ký số', 'để làm gì?'], en: ['What do you need', 'to sign?'] },
        lines: { vi: ['trên CaramOS, hôm nay'], en: ['on CaramOS, today'] },
      },
      {
        id: 'where', x: 24, y: 726, w: 270, tone: 'note',
        title: { vi: 'Cài ở đâu?', en: 'Where to get them' },
        lines: {
          vi: ['App Center, bước Chữ ký số.', 'Không có gì chọn sẵn.', 'Phần mềm bên ngoài hiện', 'thông báo trước khi cài.'],
          en: ['App Center, Digital', 'signatures step. Nothing is', 'selected for you. Apps by', 'others show a notice first.'],
        },
      },
      {
        id: 'pdf', x: 330, y: 118, w: 244,
        title: { vi: ['Ký file PDF,', 'kiểm tra chữ ký PDF'], en: ['Sign a PDF file,', 'check PDF signatures'] },
      },
      {
        id: 'portals', x: 330, y: 472, w: 244,
        title: { vi: ['Kê khai thuế, BHXH,', 'xuất hóa đơn'], en: ['File tax, social', 'insurance, invoices'] },
        lines: { vi: ['ký trên cổng điện tử'], en: ['on the online portals'] },
      },
      {
        id: 'agency', x: 330, y: 744, w: 244,
        title: { vi: ['Ký trong hệ thống', 'quản lý văn bản', 'của cơ quan nhà nước'], en: ['Sign in a state', 'agency’s document', 'management system'] },
        lines: { vi: ['chữ ký số của Ban Cơ yếu'], en: ['official-duty signatures'] },
      },
      {
        id: 'caramos', x: 604, y: 24, w: 332, tone: 'strong',
        title: { vi: 'Ký số CaramOS', en: 'CaramOS Digital Signatures' },
        lines: {
          vi: ['ký file PDF bằng USB token,', 'kiểm tra chữ ký trong file PDF;', 'mới thử với token giả lập'],
          en: ['signs PDFs with a USB token,', 'checks the signatures in PDFs,', 'tried with a software token only'],
        },
      },
      {
        id: 'xeonline', x: 604, y: 147, w: 332, tone: 'outside',
        title: { vi: 'VGCA_XeOnline', en: 'VGCA_XeOnline' },
        lines: {
          vi: ['bên ngoài: một dự án cá nhân.', 'Theo tác giả, ký PDF bằng', 'token Bit4id; chữ ký không', 'kèm dấu thời gian'],
          en: ['by others: a personal project.', 'Signs PDFs with Bit4id tokens,', 'the author says; signatures', 'carry no timestamp'],
        },
      },
      {
        id: 'remote', x: 604, y: 307, w: 332,
        title: { vi: 'Ký số từ xa', en: 'Remote signing' },
        lines: {
          vi: ['như VNPT SmartCA, MISA eSign:', 'ít phải cài nhất; hỏi xem', 'cổng bạn dùng có nhận không'],
          en: ['such as VNPT SmartCA, MISA eSign:', 'the least to install; ask', 'whether your portal accepts it'],
        },
      },
      {
        id: 'flygo', x: 604, y: 430, w: 332, tone: 'outside',
        title: { vi: 'Ký số đa năng', en: 'Ký số đa năng' },
        lines: {
          vi: ['bên ngoài, của FlyGo. Theo họ,', 'nó thay chương trình ký của cổng', 'cho token ePass2003 của MISA-CA,', 'FPT-CA, VNPT-CA. Chưa thấy ai', 'kiểm chứng với token thật'],
          en: ['by others: FlyGo. FlyGo says it', 'replaces the portals’ signing', 'program for ePass2003 tokens', 'from MISA-CA, FPT-CA, VNPT-CA;', 'we have seen no one confirm it'],
        },
      },
      {
        id: 'remmina', x: 604, y: 595, w: 332,
        title: { vi: 'Máy Windows qua Remmina', en: 'A Windows PC via Remmina' },
        lines: {
          vi: ['Remmina mở màn hình một máy', 'Windows Pro trong công ty;', 'token cắm vào máy Windows đó.', 'Chưa thử ký số qua Remmina'],
          en: ['Remmina opens the screen of an', 'office Windows Pro computer;', 'the token goes in that computer.', 'Signing this way not yet tried'],
        },
      },
      {
        id: 'not-yet', x: 604, y: 755, w: 332, tone: 'no',
        title: { vi: 'Chưa ký được trên Linux', en: 'Not possible on Linux yet' },
        lines: {
          vi: ['chương trình ký mà các hệ thống', 'này gọi tới chỉ có bản Windows'],
          en: ['the signing program these', 'systems call is Windows-only'],
        },
      },
    ],
    outline: ['need', 'pdf', 'caramos', 'xeonline', 'portals', 'remote', 'flygo', 'remmina', 'agency', 'not-yet', 'token', 'where'],
    edges: [
      { from: 'need', to: 'pdf', via: [[312, 516], [312, 151]] },
      { from: 'need', to: 'portals' },
      { from: 'need', to: 'agency', via: [[312, 516], [312, 799]] },
      { from: 'pdf', to: 'caramos', via: [[589, 151], [589, 78]] },
      { from: 'pdf', to: 'xeonline', via: [[589, 151], [589, 212]] },
      { from: 'portals', to: 'remote', via: [[589, 516], [589, 361]] },
      { from: 'portals', to: 'flygo' },
      { from: 'portals', to: 'remmina', via: [[589, 516], [589, 660]] },
      { from: 'agency', to: 'not-yet' },
    ],
  },

  // The printers page (/may-in/): from the printer you have to paper in the tray, then a stuck job. Every box says
  // only what printers-content.js says. Columns: the question and two notes (x 24–294), the three kinds of printer
  // (316–606), the way through (648–936); the bent arrows turn at x 305 and 627. The right column reads top to
  // bottom: install, ready, a stuck job, Print Queue.
  printers: {
    size: [960, 682],
    title: {
      vi: 'Sơ đồ: từ lúc cắm máy in tới lúc in ra giấy trên CaramOS',
      en: 'Map: from plugging a printer in to paper in the tray on CaramOS',
    },
    summary: {
      vi: 'Máy in laser Canon dùng CAPT cắm USB: Kiểm tra driver báo máy in chưa có driver, bấm một nút để cài captdriver hoặc driver của Canon. Máy in Canon CAPT trong mạng LAN: Kiểm tra driver, Thêm máy in…, nhập địa chỉ IP. Máy in HP, Brother, Epson, Canon PIXMA: nhiều mẫu có sẵn driver, chưa tự hiện thì thêm trong mục Máy in. Máy in sẵn sàng thì chọn nó khi in. Lệnh in kẹt hay in nhầm máy thì mở Hàng đợi in để hủy hoặc chuyển sang máy in khác. Cài không được thì bấm Nhờ giúp đỡ. Bọn mình mới thử với máy in giả lập.',
      en: 'A Canon CAPT laser printer over USB: Driver Check reports that it has no driver; one click installs captdriver or Canon’s driver. A Canon CAPT printer on the network: Driver Check, Add printer…, type its IP address. HP, Brother, Epson and Canon PIXMA printers: many models have drivers already; if one does not show up, add it from Printers. Once the printer is ready, pick it when you print. A stuck job or the wrong printer: Print Queue cancels the job or moves it to another printer. If an install fails, click Ask for help. Tried with emulated printers only.',
    },
    groups: [],
    nodes: [
      {
        id: 'tested', x: 24, y: 24, w: 270, tone: 'note',
        title: { vi: 'Đã thử tới đâu?', en: 'How far we tested' },
        lines: {
          vi: ['mới thử với máy in giả lập,', 'chưa thử với máy in', 'Canon thật'],
          en: ['with emulated printers', 'only, not yet with a real', 'Canon printer'],
        },
      },
      {
        id: 'need', x: 24, y: 225, w: 270, tone: 'start',
        title: { vi: ['Bạn có', 'máy in nào?'], en: ['Which printer', 'do you have?'] },
        lines: { vi: ['cắm USB hay nối', 'mạng văn phòng'], en: ['on USB or on', 'the office network'] },
      },
      {
        id: 'help', x: 24, y: 548, w: 270, tone: 'note',
        title: { vi: 'Cài không được?', en: 'Install failed?' },
        lines: {
          vi: ['bấm Nhờ giúp đỡ: yêu cầu', 'gửi kèm nhật ký cài đặt', 'và nhật ký máy in'],
          en: ['click Ask for help: the', 'request carries the install', 'log and the printer log'],
        },
      },
      {
        id: 'usb', x: 316, y: 24, w: 290,
        title: { vi: ['Canon laser CAPT,', 'cắm USB'], en: ['Canon CAPT laser,', 'over USB'] },
        lines: {
          vi: ['LBP2900, LBP3300, LBP6300…', 'cắm vào là có thông báo', '“Máy in chưa có driver”'],
          en: ['LBP2900, LBP3300, LBP6300…', 'a notification comes up:', '“The printer has no driver”'],
        },
      },
      {
        id: 'lan', x: 316, y: 214, w: 290,
        title: { vi: ['Canon laser CAPT', 'trong mạng LAN'], en: ['Canon CAPT laser', 'on the network'] },
        lines: {
          vi: ['LBP6300dn, LBP3310…', 'Kiểm tra driver ▸ Thêm', 'máy in…, nhập địa chỉ IP'],
          en: ['LBP6300dn, LBP3310…', 'Driver Check ▸ Add', 'printer…, type its IP'],
        },
      },
      {
        id: 'other', x: 316, y: 404, w: 290,
        title: { vi: ['HP, Brother, Epson,', 'Canon PIXMA…'], en: ['HP, Brother, Epson,', 'Canon PIXMA…'] },
        lines: {
          vi: ['nhiều mẫu có sẵn driver;', 'chưa tự hiện thì thêm', 'trong mục Máy in'],
          en: ['many models have drivers;', 'not there? Add it', 'from Printers'],
        },
      },
      {
        id: 'install', x: 648, y: 24, w: 288,
        title: { vi: 'Bấm một nút cài driver', en: 'One click installs it' },
        lines: {
          vi: ['captdriver cho LBP2900…;', 'driver của Canon thì đồng ý', 'điều khoản, tải khoảng 120 MB'],
          en: ['captdriver for the LBP2900…;', 'Canon’s driver: agree to its', 'terms, about 120 MB'],
        },
      },
      {
        id: 'ready', x: 648, y: 240, w: 288, tone: 'strong',
        title: { vi: 'Máy in sẵn sàng', en: 'The printer is ready' },
        lines: { vi: ['khi in, chọn máy in này;', 'rút ra cắm lại vẫn in được'], en: ['pick it when you print;', 'it survives a replug'] },
      },
      {
        id: 'stuck', x: 648, y: 388, w: 288,
        title: { vi: ['Lệnh in kẹt', 'hay in nhầm máy?'], en: ['Stuck job, or the', 'wrong printer?'] },
        lines: { vi: ['máy in đang tắt', 'hoặc chưa cắm'], en: ['the printer is off', 'or not plugged in'] },
      },
      {
        id: 'queue', x: 648, y: 548, w: 288,
        title: { vi: 'Hàng đợi in', en: 'Print Queue' },
        lines: {
          vi: ['thấy lệnh in của mọi máy in,', 'hủy, hoặc chuyển sang', 'máy in khác'],
          en: ['every printer’s jobs in one', 'window: cancel them, or move', 'them to another printer'],
        },
      },
    ],
    outline: ['need', 'usb', 'install', 'lan', 'other', 'ready', 'stuck', 'queue', 'help', 'tested'],
    edges: [
      { from: 'need', to: 'usb', via: [[305, 280], [305, 89]] },
      { from: 'need', to: 'lan' },
      { from: 'need', to: 'other', via: [[305, 280], [305, 469]] },
      { from: 'usb', to: 'install' },
      { from: 'install', to: 'ready' },
      { from: 'lan', to: 'ready', shift: -16 },
      { from: 'other', to: 'ready', via: [[627, 469], [627, 308]] },
      { from: 'ready', to: 'stuck' },
      { from: 'stuck', to: 'queue' },
    ],
  },
};

typeset(diagrams);

// Type sizes in diagram units. FeatureDiagram uses the same numbers.
export const type = { title: 17, line: 15, label: 14, group: 15 };
const TITLE_STEP = 22;
const LINE_STEP = 21;
const LABEL_STEP = 18;
export const PAD_X = 18;
export const STACK_OFFSET = 6;

const asLines = (value) => (Array.isArray(value) ? value : value ? [value] : []);

// A rough width of a line of Be Vietnam Pro: wide enough to warn before text runs out of its box.
export function textWidth(text, size, bold = false) {
  return [...text].length * size * (bold ? 0.61 : 0.57);
}

function nodeBox(node, lang) {
  const titles = asLines(node.title[lang]);
  const lines = asLines(node.lines?.[lang]);
  const h = 30 + TITLE_STEP * (titles.length - 1) + (lines.length ? 23 + LINE_STEP * (lines.length - 1) : 0) + 14;
  return { x: node.x, y: node.y, w: node.w, h };
}

const overlap = (a0, a1, b0, b1) => [Math.max(a0, b0), Math.min(a1, b1)];

// Where an arrow leaves a box toward point p, straight on: through the top or bottom when p is above or below the
// box, through a side when p is beside it.
function attach(box, [px, py]) {
  if (px >= box.x && px <= box.x + box.w) return [px, py < box.y ? box.y : box.y + box.h];
  if (py >= box.y && py <= box.y + box.h) return [px < box.x ? box.x : box.x + box.w, py];
  throw new Error(`diagram: the point ${px},${py} is neither above, below nor beside a box`);
}

function routeOf(a, b, edge) {
  if (edge.via) return [attach(a, edge.via[0]), ...edge.via, attach(b, edge.via[edge.via.length - 1])];
  const shift = edge.shift || 0;
  const [x0, x1] = overlap(a.x, a.x + a.w, b.x, b.x + b.w);
  if (x1 - x0 >= 16) {
    const x = (x0 + x1) / 2 + shift;
    return a.y + a.h <= b.y ? [[x, a.y + a.h], [x, b.y]] : [[x, a.y], [x, b.y + b.h]];
  }
  const [y0, y1] = overlap(a.y, a.y + a.h, b.y, b.y + b.h);
  if (y1 - y0 >= 16) {
    const y = (y0 + y1) / 2 + shift;
    return a.x + a.w <= b.x ? [[a.x + a.w, y], [b.x, y]] : [[a.x, y], [b.x + b.w, y]];
  }
  throw new Error(`diagram: ${edge.from} and ${edge.to} do not face each other; give the edge a via point`);
}

// Everything FeatureDiagram needs to draw a diagram in one language: boxes, arrow paths and label positions.
export function layoutDiagram(diagram, lang) {
  const nodes = diagram.nodes.map((node) => {
    const box = nodeBox(node, lang);
    const stack = node.stack || 0;
    // Arrows meet the outline of the whole stack, not the front card.
    const outer = { x: box.x, y: box.y - stack * STACK_OFFSET, w: box.w + stack * STACK_OFFSET, h: box.h + stack * STACK_OFFSET };
    const titles = asLines(node.title[lang]);
    const lines = asLines(node.lines?.[lang]);
    // Baselines of the title lines, then of the other lines, as nodeBox measured them.
    const titleYs = titles.map((_, i) => box.y + 30 + TITLE_STEP * i);
    const lineYs = lines.map((_, i) => box.y + 30 + TITLE_STEP * (titles.length - 1) + 23 + LINE_STEP * i);
    return { ...node, box, outer, stack, titles, lines, titleYs, lineYs };
  });
  const groups = diagram.groups.map((group) => ({ ...group, box: { x: group.x, y: group.y, w: group.w, h: group.h }, text: group.label[lang] }));
  const boxes = new Map([...groups.map((group) => [group.id, group.box]), ...nodes.map((node) => [node.id, node.outer])]);
  const inGroup = ([px, py]) => groups.some(({ box }) => px >= box.x && px <= box.x + box.w && py >= box.y && py <= box.y + box.h);

  const edges = diagram.edges.map((edge) => {
    const a = boxes.get(edge.from);
    const b = boxes.get(edge.to);
    if (!a || !b) throw new Error(`diagram: no box called ${a ? edge.to : edge.from}`);
    const points = routeOf(a, b, edge);
    // The label goes on the longest leg, unless the edge names one.
    let leg = edge.leg ?? 0;
    if (edge.leg === undefined) {
      let longest = -1;
      for (let i = 0; i < points.length - 1; i += 1) {
        const length = Math.abs(points[i + 1][0] - points[i][0]) + Math.abs(points[i + 1][1] - points[i][1]);
        if (length > longest) { longest = length; leg = i; }
      }
    }
    const [p, q] = [points[leg], points[leg + 1]];
    const horizontal = p[1] === q[1];
    const lines = asLines(edge.label?.[lang]);
    const mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + (edge.dy || 0)];
    let label;
    if (horizontal) {
      const below = edge.side === 'below';
      const first = below ? mid[1] + 18 : mid[1] - 8 - LABEL_STEP * (lines.length - 1);
      label = { x: mid[0], anchor: 'middle', ys: lines.map((_, i) => first + LABEL_STEP * i), room: Math.abs(q[0] - p[0]) };
    } else {
      const left = edge.side === 'left';
      const first = mid[1] - (LABEL_STEP * (lines.length - 1)) / 2 + 5;
      label = { x: mid[0] + (left ? -10 : 10), anchor: left ? 'end' : 'start', ys: lines.map((_, i) => first + LABEL_STEP * i) };
    }
    return { ...edge, points, lines, label, onTint: inGroup(mid) };
  });

  return { width: diagram.size[0], height: diagram.size[1], title: diagram.title[lang], summary: diagram.summary[lang], groups, nodes, edges };
}

// The same diagram as an outline, for phones and screen readers: the areas and boxes in reading order, each with
// the arrows that leave it.
export function diagramOutline(diagram, lang) {
  const layout = layoutDiagram(diagram, lang);
  const names = new Map([
    ...layout.groups.map((group) => [group.id, group.text.split(':')[0]]),
    ...layout.nodes.map((node) => [node.id, node.titles.join(' ')]),
  ]);
  const linksOf = (id) => layout.edges.filter((edge) => edge.from === id)
    .map((edge) => ({ to: names.get(edge.to), text: edge.lines.join(' '), both: Boolean(edge.both) }));
  const item = (node) => ({
    id: node.id,
    title: node.titles.join(' '),
    ...(node.list ? { list: node.lines } : { text: node.lines.join(' ') }),
    links: linksOf(node.id),
  });
  const byPosition = (a, b) => (a.box.y - b.box.y) || (a.box.x - b.box.x);
  const blocks = [
    ...layout.groups.map((group) => ({
      id: group.id,
      box: group.box,
      group: { id: group.id, title: group.text, links: linksOf(group.id), items: layout.nodes.filter((node) => node.group === group.id).sort(byPosition).map(item) },
    })),
    ...layout.nodes.filter((node) => !node.group).map((node) => ({ id: node.id, box: node.box, node: item(node) })),
  ];
  const order = diagram.outline || [];
  const rank = (block) => (order.includes(block.id) ? order.indexOf(block.id) : order.length);
  return blocks.sort((a, b) => (rank(a) - rank(b)) || byPosition(a, b)).map(({ group, node }) => group || node);
}

// Lines that look wider than their box, or labels that run off the diagram, in either language.
export function diagramWarnings(name, diagram) {
  const warnings = [];
  for (const lang of ['vi', 'en']) {
    const layout = layoutDiagram(diagram, lang);
    for (const node of layout.nodes) {
      const room = node.w - 2 * PAD_X;
      for (const title of node.titles) {
        if (textWidth(title, type.title, true) > room) warnings.push(`${name}/${lang}: the title "${title}" may be too wide for its box (${node.w})`);
      }
      for (const line of node.lines) {
        if (textWidth(line, type.line) > room) warnings.push(`${name}/${lang}: the line "${line}" may be too wide for its box (${node.w})`);
      }
    }
    for (const edge of layout.edges) {
      for (const line of edge.lines) {
        const width = textWidth(line, type.label);
        const left = edge.label.anchor === 'middle' ? edge.label.x - width / 2 : edge.label.anchor === 'end' ? edge.label.x - width : edge.label.x;
        if (left < 0 || left + width > layout.width) warnings.push(`${name}/${lang}: the label "${line}" runs off the diagram`);
        if (edge.label.room !== undefined && width > edge.label.room - 12) warnings.push(`${name}/${lang}: the label "${line}" is wider than its arrow`);
      }
    }
  }
  return warnings;
}
