// Every word and fact on the page, in Vietnamese and English. The page components are in App.jsx.

// The release offered is in server/release.js, which the download counter (functions/tai) reads too.
import { VERSION, r2Url } from '../server/release.js';
import { signingCopy } from './signing-content.js';
import { contactCopy } from './contact-content.js';
import { typingCopy } from './typing-content.js';
import { printersCopy } from './printers-content.js';
import { appCenterCopy } from './appcenter-content.js';
import { infoCopy } from './info-content.js';
import { partPages, lookGallery } from './parts-content.js';
import { guideCopy } from './guide-content.js';
import { CONVERT, convertCopy, convertPaths } from './convert-content.js';
import { UPGRADE, upgradeCopy, upgradePaths } from './upgrade-content.js';

export { VERSION };

export const links = {
  // The download buttons count the click (functions/tai) and send the browser to the ISO on Cloudflare R2; the backup
  // links go the same way to SourceForge. ?from=<place> on a button says where the click came from.
  download: '/tai/cinnamon',
  downloadXfce: '/tai/xfce',
  mirrorCinnamon: '/tai/cinnamon?mirror=sourceforge',
  mirrorXfce: '/tai/xfce?mirror=sourceforge',
  // The files themselves, for search engines and llms.txt (not counted).
  isoCinnamon: r2Url('cinnamon'),
  isoXfce: r2Url('xfce'),
  release: `https://github.com/VN-Linux-Family/CaramOS/releases/tag/v${VERSION}`,
  checksums: `https://github.com/VN-Linux-Family/CaramOS/releases/download/v${VERSION}/SHA256SUMS`,
  checksumsXfce: `https://github.com/VN-Linux-Family/CaramOS/releases/download/v${VERSION}/SHA256SUMS-xfce`,
  repo: 'https://github.com/VN-Linux-Family/CaramOS',
  org: 'https://github.com/VN-Linux-Family',
  vnlf: 'https://vietnamlinuxfamily.net',
  apps: 'https://apps.vietnamlinuxfamily.net',
  facebook: 'https://www.facebook.com/groups/vietnamlinuxcommunity',
  telegram: 'https://t.me/vietnamlinuxfamily',
  discord: 'https://discord.gg/gVAJDUMC2n',
  issues: 'https://github.com/VN-Linux-Family/CaramOS/issues',
  appExplorer: 'https://github.com/VN-Linux-Family/apps-vietnamlinuxfamily',
  mirror: 'https://github.com/VN-Linux-Family/mirror',
  unikorn: 'https://unikorn.vn/p/caramos?ref=embed-caramos',
  installer: '/install-caramos-ota.sh',
  // Where the contact forms of the Education and Business pages send their email. The same address is in the
  // CaramOS packages' metadata; change it here only.
  contactEmail: 'developer@vietnamlinuxfamily.net',
  // The Facebook profile the owner gave for the contact block of the Education and Business pages (2026-11-23).
  contactFacebook: 'https://www.facebook.com/mrd.900s/',
};

export const installCommand = 'curl -fsSL https://caramos.vietnamlinuxfamily.net/install-caramos-ota.sh | sudo bash';
export const upgradeCommand = 'sudo caramos-ota --upgrade --yes';
// Every link of a header menu (copy[lang].menu) with its groups opened: [[text, target], …].
export const menuLinks = (menu) => menu.flatMap(([text, target]) => (Array.isArray(target) ? target : [[text, target]]));
export const shots = '/assets/screenshots';
// A window on the CaramOS wallpaper, every one the same size (public/assets/shots, CaramOS 1.6.0, 1040 × 650 at 200 %).
const shot = (name, alt) => [`/assets/shots/${name}.webp`, alt, 1600, 1000];
// The first picture of the home page: the App Center at the first login (redesigned in 1.5.0). The prerender preloads
// it and names it in the JSON-LD; its phone copy is in smallCopies.
export const heroShot = `${shots}/first-login-150.webp`;

// The Canon CAPT printers Driver Check sets up, as in its tables (caramos-ota: canon_capt.USB_MODELS and MODELS,
// knowledge.CAPTDRIVER_MODELS and CAPTDRIVER_WORKS). [name, experimental]
export const canonUsbPrinters = ['LBP-1120', 'LBP-1210', 'LBP3200', 'LBP3210', 'LBP3300', 'LBP3310', 'LBP3500', 'LBP5000',
  'LBP5050', 'LBP5100', 'LBP5300', 'LBP6020', 'LBP6200', 'LBP6300dn', 'LBP7010C/LBP7018C', 'LBP7200C/LBP7200Cdn',
  'LBP9100Cdn'].map((name) => [name, false]);
export const captdriverPrinters = [['LBP2900/LBP2900B', false], ['LBP3000', true], ['LBP3010/LBP3018/LBP3050', false],
  ['LBP3100/LBP3108/LBP3150', true], ['LBP6000/LBP6018', true]];
export const networkPrinters = ['LBP3300', 'LBP3310', 'LBP3500', 'LBP5000', 'LBP5050', 'LBP5300', 'LBP6300dn', 'LBP6300n',
  'LBP6310dn', 'LBP7200C/LBP7200Cdn', 'LBP7210Cdn', 'LBP9100Cdn', 'LBP9200C'].map((name) => [name, false]);

export const banners = [
  [`${shots}/first-login.webp`, 'heroLightAlt'],
  [`${shots}/desktop-dark.webp`, 'heroDarkAlt'],
];

export const githubApi = {
  repo: 'https://api.github.com/repos/VN-Linux-Family/CaramOS',
  contributors: 'https://api.github.com/repos/VN-Linux-Family/CaramOS/contributors?per_page=12',
};

export const fallbackRepo = {
  stargazers_count: '—',
  forks_count: '—',
  open_issues_count: '—',
  license: { spdx_id: 'GPL-3.0' },
};

export function compactNumber(value) {
  if (typeof value !== 'number') return value;
  return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(value);
}



export const copy = {
  vi: {
    language: 'EN',
    nav: ['Tổng quan', 'Bản Xfce', 'Tính năng', 'Máy in', 'Nâng cấp', 'Release note', 'Hệ sinh thái', 'Tải ISO'],
    heroBadge: `Bản chính thức ${VERSION} · Linux Mint 22.3 Cinnamon và Xfce · GPL-3.0`,
    upgradeNotice: `Đang dùng CaramOS? Lên ${VERSION} không cần cài lại`,
    seoTitle: `CaramOS ${VERSION} — hệ điều hành Linux cho người Việt`,
    seoDescription: `CaramOS ${VERSION}, bản phát hành chính thức dựa trên Linux Mint 22.3 Cinnamon và Ubuntu 24.04 LTS, có thêm bản Xfce cho máy 2 GB và phòng máy ở trường học: tiếng Việt và bộ gõ Lotus có sẵn, App Center cài ứng dụng bằng một nút, Kiểm tra driver, Control Center, Góp ý & hỗ trợ và cập nhật OTA không cần cài lại.`,
    heroTitle: 'CaramOS — bản phân phối Linux cho người dùng Việt Nam',
    heroLead: `Bản phát hành chính thức ${VERSION} trên nền Linux Mint 22.3 và Ubuntu 24.04 LTS, có hai bản: Cinnamon cho máy từ 4 GB RAM, và Xfce nhẹ hơn cho máy 2 GB và phòng máy ở trường. Tiếng Việt và bộ gõ Lotus có sẵn, App Center cài ứng dụng bằng một nút, Kiểm tra driver báo ngay máy còn thiếu gì, và cộng đồng Vietnam Linux Family ở ngay trên thanh tác vụ.`,
    downloadCinnamon: 'Tải bản Cinnamon',
    downloadCinnamonNote: '2,9 GB, cho máy từ 4 GB RAM',
    downloadXfce: 'Tải bản Xfce',
    downloadXfceNote: '2,9 GB, cho máy 2 GB và phòng máy',
    mirrorLead: 'Không tải được? Dùng link dự phòng trên SourceForge:',
    mirrorCinnamon: 'bản Cinnamon',
    mirrorXfce: 'bản Xfce',
    mirrorLink: 'Link dự phòng (SourceForge)',
    featuresCta: 'Xem tính năng',
    checksums: 'SHA256 bản Cinnamon',
    releaseDetails: 'Chi tiết phát hành',
    heroLightAlt: 'CaramOS ở lần đăng nhập đầu tiên: App Center và Kiểm tra driver',
    heroDarkAlt: 'CaramOS ở chế độ tối, mở Control Center',
    bannerStackLabel: 'Đổi giữa hai ảnh chụp CaramOS',
    otaBadge: 'Trung tâm cập nhật CaramOS',
    otaFlowLabel: 'Ba bước nâng cấp trong Trung tâm cập nhật',
    otaFlow: [
      [`${shots}/update-available-131.webp`, 'Trung tâm cập nhật báo có bản 1.3.1', 'Trung tâm cập nhật tự báo khi có bản mới.'],
      [`${shots}/update-progress.webp`, 'Trung tâm cập nhật đang cập nhật CaramOS', 'Bấm Cập nhật và nhập mật khẩu, CaramOS tự làm từng bước.'],
      [`${shots}/update-done.webp`, 'Cập nhật CaramOS thành công', 'Xong là dùng tiếp. Dữ liệu và ứng dụng của bạn vẫn nguyên.'],
    ],
    source: 'Mã nguồn',
    community: 'Cộng đồng',
    supportPage: 'Donate',
    statLabels: ['Stars', 'Forks', 'Issues', 'License'],
    contributorsTitle: 'Người đóng góp',
    contributorsLead: 'Theo số commit trên GitHub.',
    contributorsFallback: 'Chưa tải được danh sách từ GitHub. Bạn xem danh sách mới nhất trên GitHub nhé.',
    xfce: {
      tag: 'Mới trong 1.4.0',
      title: 'CaramOS Xfce: nhẹ cho máy 2 GB và phòng máy ở trường',
      lead: 'Bản mới dành cho máy 2 GB RAM, máy cũ và phòng máy ở trường học. Nhẹ hơn bản Cinnamon mà vẫn đủ những thứ quen thuộc của CaramOS.',
      points: [
        'Vừa bật máy, Task Manager báo khoảng 610 MB RAM trên máy 2 GB; bản Cinnamon đo cùng cách khoảng 780 MB.',
        'Vẫn có thanh tác vụ ba đảo, Control Center, App Center, Kiểm tra driver, Góp ý & hỗ trợ, bộ gõ tiếng Việt và Trung tâm cập nhật.',
        'Giao diện mặc định là tiếng Anh, đúng chữ trong sách Tin học (New, Folder, Copy, Paste…), học sinh nhìn sách là làm theo được. Chọn tiếng Việt lúc cài thì có giao diện tiếng Việt; gõ tiếng Việt vẫn như bình thường.',
        'Tệp: bấm chuột phải chọn New ▸ Folder, có sẵn mẫu Word, Excel, PowerPoint; khung bên trái là cây thư mục như Windows Explorer.',
      ],
      download: 'Tải bản Xfce (2,9 GB)',
      checksums: 'SHA256 bản Xfce',
      stackLabel: 'Đổi giữa hai ảnh chụp bản Xfce',
      images: [
        [`${shots}/xfce-desktop-140.webp`, 'CaramOS Xfce với Control Center mở ở góc phải thanh tác vụ'],
        [`${shots}/xfce-files-140.webp`, 'Tệp trên bản Xfce: chuột phải chọn New ▸ Folder, khung trái là cây thư mục'],
      ],
      cards: [
        {
          title: 'Phòng máy: quản lý lớp học bằng vài cú bấm',
          text: 'Công cụ Phòng máy tự cài và thiết lập Veyon (hoặc Epoptes, nhẹ hơn) để giáo viên xem màn hình, gửi tin nhắn và điều khiển máy học sinh. Máy giáo viên hiện một mã 6 số; máy học sinh tự tìm máy giáo viên trong mạng của trường, nhập mã là vào lớp.',
          image: [`${shots}/lab-veyon-140.webp`, 'Veyon Master trên máy giáo viên thấy màn hình của máy học sinh'],
          overlay: [`${shots}/lab-code-140.webp`, 'Mã ghép nối 6 số trên máy giáo viên'],
        },
        {
          title: 'Phần mềm học tập trong App Center',
          text: 'Hai bước Tin học cho các em và Lập trình, Toán, Khoa học và soạn bài giảng có 17 phần mềm, trong đó có GCompris, Tux Paint, Klavaro (luyện gõ phím), KTurtle, Thonny (học Python), Stellarium, TurboWarp (Scratch 3) và GeoGebra. Không có gì chọn sẵn, nên máy ở nhà không phải tải về nếu không cần.',
          image: [`${shots}/app-center-edu-150.webp`, 'Phần mềm học tập trong App Center (ảnh chụp bản 1.5.0)'],
        },
      ],
      note: 'Phòng máy, phần mềm học tập, Mới ▸ Thư mục và cây thư mục có trên cả hai bản. Máy đang chạy bản Cinnamon không tự chuyển sang Xfce; muốn dùng bản Xfce thì cài mới từ ISO Xfce.',
    },
    featuresTitle: 'Dùng Linux có khó không?',
    featuresLead: 'Trên CaramOS thì không. Cài ứng dụng, cài driver, đổi thiết lập hay cập nhật máy đều làm bằng nút bấm, không phải gõ lệnh. Gặp khó thì bạn hỏi cộng đồng ngay trên thanh tác vụ.',
    // The features of /tinh-nang/: the name of the thing, one line, its picture, and a link to its own page if it has one.
    features: [
      {
        id: 'app-center', tab: 'App Center',
        title: 'App Center',
        lead: 'Tìm ứng dụng rồi bấm Cài đặt: Zalo, Chrome, bộ văn phòng. Không dùng nữa thì gỡ cũng ở đây.',
        media: { type: 'shot', main: shot('app-center', 'App Center tìm “van phong” ra CHITUP Office, WPS Office, LibreOffice, ONLYOFFICE; bên cạnh là trang Đã cài với nút gỡ') },
        link: ['Xem trang App Center →', '/app-center/'],
      },
      {
        id: 'driver-check', tab: 'Kiểm tra driver',
        title: 'Kiểm tra driver',
        lead: 'Xem phần cứng nào đã chạy, cài driver còn thiếu bằng một nút. Dùng được cả khi chạy thử từ USB.',
        media: { type: 'shot', main: shot('kiem-tra-driver', 'Kiểm tra driver đề xuất cài driver NVIDIA 580 cho card GeForce GTX 1650 (phần cứng mẫu)') },
        link: ['Xem trang Kiểm tra driver →', '/kiem-tra-driver/'],
      },
      {
        id: 'control-center', tab: 'Control Center',
        title: 'Control Center',
        lead: 'Bấm góc phải thanh tác vụ để chỉnh Wi-\u2060Fi, Bluetooth, âm lượng, độ sáng, chế độ tối và chế độ nguồn.',
        media: { type: 'shot', main: shot('control-center', 'Control Center mở ở góc phải thanh tác vụ, với các ô mạng, Bluetooth, chế độ tối, chế độ nguồn và thanh âm lượng') },
      },
      {
        id: 'help', tab: 'Góp ý & hỗ trợ',
        title: 'Góp ý & hỗ trợ',
        lead: 'Bấm dấu hỏi trên thanh tác vụ để hỏi hay báo lỗi, kèm được ảnh chụp màn hình. Cộng đồng trả lời bằng tiếng Việt.',
        media: { type: 'shot', main: shot('ho-tro', 'Cửa sổ Góp ý & hỗ trợ, bên cạnh là danh sách yêu cầu đã gửi và câu trả lời của cộng đồng (yêu cầu mẫu)') },
        link: ['Xem trang Góp ý & hỗ trợ →', '/gop-y-ho-tro/'],
      },
      {
        id: 'island-dock', tab: 'Thanh tác vụ',
        title: 'Thanh tác vụ và menu Start',
        lead: 'Ứng dụng hay dùng ghim sẵn trong menu Start. Bấm phím Super rồi gõ là tìm được ứng dụng, tệp hay cài đặt.',
        media: { type: 'shot', main: shot('menu-start', 'Menu Start của CaramOS với các ứng dụng đã ghim, bên dưới là thanh tác vụ') },
      },
      {
        id: 'look', tab: 'CaramOS Looks',
        title: 'CaramOS Looks',
        lead: 'Sáu giao diện dựng sẵn, sáng và tối. Chọn một giao diện, cả màn hình đổi theo. Đang là bản beta.',
        media: { type: 'shot', main: shot('looks-chon-nhanh', 'CaramOS Looks, trang Chọn nhanh, liệt kê CaramOS, CaramOS cổ điển, kiểu Hyprland, macOS, Unity và Windows') },
        link: ['Xem trang CaramOS Looks →', '/caramos-looks/'],
      },
    ],
    printers: {
      tag: 'Mới trong 1.3.9',
      title: 'Có máy in laser Canon? Driver cài bằng một\u00a0nút',
      lead: 'Máy in laser Canon dùng CAPT như LBP2900, LBP3300 hay LBP6300dn vốn khó cài trên Linux. Trên CaramOS, Kiểm tra driver tự nhận ra máy in, cài đúng driver và tạo hàng đợi in. Bạn không phải gõ lệnh nào.',
      steps: [
        ['Cắm máy in', 'Có ngay thông báo “Máy in chưa có driver”.'],
        ['Bấm cài driver', 'Bấm nút cài trong Kiểm tra driver rồi nhập mật khẩu. Driver của Canon cần bạn đồng ý điều khoản của Canon trước.'],
        ['In', 'Khi in, chọn máy in vừa cài. Rút ra cắm lại hay khởi động lại máy vẫn in được.'],
      ],
      image: [`${shots}/printer-canon-driver-check.webp`, 'Kiểm tra driver báo máy in Canon LBP6300 chưa có driver, với nút Cài driver của Canon'],
      models: 'dòng máy',
      usbTitle: 'Cắm cáp USB',
      usbHow: 'Kiểm tra driver tự nhận ra máy in ngay khi cắm vào.',
      canonGroup: 'Driver chính hãng của Canon',
      newLabel: 'Mới',
      captGroup: 'Driver mã nguồn mở captdriver',
      captSince: 'có từ bản 1.3.7',
      experimental: 'thử nghiệm',
      networkTitle: 'Máy in qua mạng LAN',
      networkHow: 'Mở Kiểm tra driver, bấm “Thêm máy in…”, chọn mẫu máy rồi nhập địa chỉ IP của máy in.',
      otherTitle: 'Máy in phun Canon PIXMA hay máy in hãng khác?',
      other: 'Các máy này dùng driver có sẵn trong CaramOS, không nằm trong danh sách trên. Mở Máy in trong menu để thêm máy, rồi chọn hãng và mẫu máy, ví dụ Canon PIXMA MG8120 hay PIXMA iP8720.',
      note: 'Chưa hỗ trợ: LBP810, LBP3600, LBP5200. CaramOS tải driver của Canon thẳng từ máy chủ của Canon và kiểm tra trước khi cài. Điều khoản của Canon cho phép dùng cho mục đích cá nhân, phi thương mại.',
    },
    statsTitle: 'Nhẹ hơn Linux Mint gốc, không đơ khi hết RAM',
    statsLead: 'Đo trên cùng một máy ảo (4 nhân, 6 GB RAM) với Linux Mint 22.3 Cinnamon gốc; RAM đo 5 phút sau khi khởi động.',
    stats: [
      ['2,9 GB', 'ISO cài đặt', 'Linux Mint 22.3: 3,1 GB'],
      ['865 MiB', 'RAM khi máy rảnh', 'Linux Mint 22.3: 941 MiB'],
      ['0 lần', 'đơ máy khi RAM cạn, nhờ earlyoom', 'Linux Mint 22.3 đơ hơn 30 phút (ổ cứng chậm)'],
      ['2029', 'hỗ trợ bảo mật', 'nền Ubuntu 24.04 LTS'],
    ],
    extrasTitle: 'Tiện ích nhỏ',
    extrasTab: 'Tiện ích nhỏ',
    extras: [
      ['camera', 'Chụp màn hình', 'PrtSc chụp cả màn hình, Ctrl+V để dán. Super+Shift+S để chọn vùng, vẽ, làm mờ.', 'Tiện ích'],
      ['apps', 'Super+V', 'Mở lại những gì đã sao chép, như Win+V trên Windows.', 'Tiện ích'],
      ['shield', 'Phím tắt quen thuộc', 'Super+L khóa máy, Ctrl+Alt+Delete mở hộp đăng xuất.', 'Tiện ích'],
      ['locale', 'Kiểu Việt Nam', 'Múi giờ, ngày tháng và phông chữ tiếng Việt đặt sẵn.', 'Tiếng Việt'],
    ],
    ecosystemTitle: 'Hệ sinh thái VNLF',
    ecosystemLead:
      'Các kênh và tài nguyên chính thức của Vietnam Linux Family phục vụ trao đổi cộng đồng, phân phối nội dung và phát triển dự án.',
    openSourceTitle: 'Thông tin dự án mã nguồn mở',
    openSourceLead: 'Công khai trên GitHub theo giấy phép GPL-3.0, ai cũng góp được.',
    buildTitle: 'Cách dựng ISO',
    buildLead: 'Giải nén ISO Linux Mint, thêm gói và cấu hình của CaramOS, rồi đóng gói lại.',
    otaTitle: `Nâng cấp lên CaramOS ${VERSION} không cần cài lại`,
    otaLead:
      `Máy chạy CaramOS 1.0.2 trở lên đã có Trung tâm cập nhật. Nó tự kiểm tra bản mới và báo khi có bản ${VERSION}, bạn bấm Cập nhật là xong. Từ bản 1.5.0, máy tự cài bản mới trong lúc bạn làm việc, trừ khi bạn tắt Tự động cập nhật. Máy còn ở bản 1.0.1 thì chạy lệnh cài Trung tâm cập nhật một lần.`,
    otaInstallLabel: 'Máy CaramOS 1.0.1 (chưa có Trung tâm cập nhật):',
    otaInstallHint: 'Chạy một lần, rồi mở “Trung tâm cập nhật CaramOS” từ Start Menu.',
    otaUpgradeLabel: 'Muốn nâng cấp ngay, không chờ thông báo:',
    otaUpgradeHint: 'Không vội thì bỏ qua bước này. Trung tâm cập nhật tự kiểm tra mỗi ngày và báo khi có bản mới.',
    otaCopy: 'Copy lệnh',
    otaCopyInstallLabel: 'Chép lệnh cài Trung tâm cập nhật',
    otaCopyUpgradeLabel: 'Chép lệnh nâng cấp ngay',
    otaCopied: 'Đã copy',
    otaSteps: [
      ['Máy 1.0.2 trở lên', 'Chờ thông báo của Trung tâm cập nhật rồi bấm Cập nhật.'],
      ['Máy 1.0.1', 'Chạy lệnh cài Trung tâm cập nhật một lần duy nhất.'],
      ['Cần nâng cấp ngay', 'Chạy sudo caramos-ota --upgrade --yes trong Terminal.'],
    ],
    releaseNotesTitle: 'Có gì mới qua từng bản',
    releaseNotesTab: 'Lịch sử cập nhật',
    releaseNotesLead:
      (latest) => `${latest} là bản mới nhất. CaramOS phát hành chính thức từ bản 1.3.0; các bản 1.0.x trước đó là Open Beta. Cuộn danh sách để xem thay đổi đáng chú ý của từng bản.`,
    releaseListLabel: 'Danh sách các bản phát hành, cuộn để xem thêm',
    releaseCurrent: 'Mới nhất',
    releaseScrollHint: 'Cuộn để xem các bản trước ↓',
    initialRelease: ['1.0.1', 'Phát hành đầu tiên', ['Bản Open Beta đầu tiên của CaramOS dành cho người dùng Việt Nam.', 'Cung cấp nền tảng Linux Mint 22.3 Cinnamon với cấu hình tiếng Việt, branding CaramOS và bộ ứng dụng cơ bản.']],
    releaseNotes: [
      // 1.7.0.4 (tag ota-1.7.0.4): packages only, no ISO of its own.
      ['1.7.0.4', 'Sửa nhiều lỗi nhỏ, nhất là bản Xfce và phòng máy', [
        'Bản Xfce: màn hình khóa tự tối sau một phút như trước, IBus gõ được cả trong chương trình GTK 3 và GTK 4, gõ "tẻm" vẫn ra Trình dòng lệnh.',
        'Chụp màn hình bằng Super+Shift+S hay nút trong Control Center chạy được cả với Flameshot cài từ Flathub.',
        'Từ lần cập nhật kernel tới: tắt máy ở màn hình đăng nhập thì lần sau menu khởi động chỉ chờ 10 giây. Logo lúc khởi động không làm màn hình đăng nhập hiện chậm trên máy yếu.',
        'Ổ gần đầy: máy tự dọn gói tải về cũ trước khi báo thiếu chỗ.',
        'Menu Start: giữ Ctrl rồi lăn chuột để đổi cỡ biểu tượng. Bản Xfce làm được cả trên màn hình nền.',
        'Phòng máy: Veyon Master có tiếng Việt, không còn mở hai cửa sổ, chỉ phải mở lại khi phòng có máy mới.',
        'Phòng máy: mỗi lần mở trang ghép nối là một mã mới. Máy giáo viên và máy học sinh cùng có bản này mới ghép được; phòng đã ghép vẫn như cũ.',
      ]],
      // 1.7.0.3 (tag v1.7.0.3 with its own ISOs, or ota-1.7.0.3): no stages, every computer. Online only when
      // caramos-ota 1.7.0.3 can be installed from the PPA.
      ['1.7.0.3', 'Cài driver yên tâm hơn, sửa nhiều lỗi nhỏ', [
        'Cài driver không được thì máy tự gỡ lại sạch sẽ, không còn kẹt làm app khác cũng không cài được. Cài driver NVIDIA cũng không còn làm hỏng driver khác trên máy, như của VirtualBox hay màn hình DisplayLink.',
        'Ổ đĩa gần đầy vẫn nhận được các bản vá nhỏ. Nếu ổ đã đầy hẳn hay nguồn cập nhật đang tắt thì Trung tâm cập nhật nói rõ, kèm nút bật lại nguồn.',
        'Bản Xfce: gõ tìm trong menu Start mà lỡ dính dấu, như "tẻm", vẫn ra Terminal, và gõ nhanh rồi nhấn Enter là mở đúng app. Bấm xem thư mục của file vừa tải trong trình duyệt thì Files mở ra. Đăng nhập xong máy không còn báo đã kết nối mạng.',
        'Bản Cinnamon: đổi giao diện xong, biểu tượng trên màn hình nền vẫn còn đó. Phóng to màn hình lên 200% rồi trở lại, thanh tác vụ không bị méo.',
        'Màn hình thấp như 1280x800 hay 1366x768: menu nguồn trong Control Center hiện đủ, không bị khuất phần dưới.',
        'Ổ đĩa mã hóa: lúc mở máy có ô để gõ mật khẩu, gõ tới đâu hiện dấu chấm tới đó.',
        'Máy có bộ Office thì file .csv mở bằng bộ Office đó, không còn mở bằng trình soạn thảo văn bản.',
        'ISO mới 1.7.0.3: cài cạnh Windows an toàn hơn. Trình cài đặt xem Windows đã tắt hẳn chưa rồi mới chia lại ổ đĩa, chưa thì nó chỉ bạn cách làm. Chọn xóa sạch ổ đĩa và bật mã hóa thì trình cài đặt hỏi lại trước khi xóa, bấm Quay lại là mọi thứ còn nguyên. Cài đè lên CaramOS cũ mà không định dạng thì máy vẫn khởi động bình thường, không còn chạy nhầm kernel cũ. Trang chọn Wi-Fi và phần khóa khôi phục ổ đĩa giờ là tiếng Việt.',
      ]],
      // 1.7.0.2: new ISOs (tag v1.7.0.2, ISO=1), because the installer of every earlier one stands still when the box for
      // an encrypted home folder is ticked, and the handover of computers from before 1.7.0 to the packages. Online once the
      // two ISOs have been tried. Computers in use get it days later and in stages (5 %, 25 %, 100 % on /quan-tri): the text
      // says so, and so does download.installed in src/thuymac/tm-content.js. The notes are those of the tag; the last three,
      // about the ISOs, are only here.
      ['1.7.0.2', 'CaramOS đổi cách cập nhật, màn hình vẫn như cũ', [
        'Bản này gần như không có gì mới để nhìn thấy. Giao diện, bộ gõ và những gì bạn đã tự chỉnh vẫn giữ nguyên.',
        'Máy dùng CaramOS từ trước 1.7.0 nay chuyển sang cách cập nhật mới, giống máy cài mới từ 1.7.0. Máy tải sẵn, rồi thường làm nốt ở lần mở máy sau. Lần đó màn hình đăng nhập lên chậm hơn mọi khi, bạn cứ để máy chạy, đừng tắt ngang.',
        'Các máy chuyển dần theo từng đợt, không cùng một ngày. Máy chưa tới lượt vẫn dùng bình thường, bạn không phải làm gì.',
        'Máy cài mới từ 1.7.0 đã dùng cách này rồi, nên bản này chỉ sửa vài lỗi nhỏ.',
        'Ổ đĩa không đủ chỗ để cập nhật thì Trung tâm cập nhật nói rõ cần xóa bớt khoảng bao nhiêu MB. Lỡ để ổ đầy hẳn thì giao diện và gõ tiếng Việt cũng không còn mất theo.',
        'Đổi mật khẩu mà chọn hiện mật khẩu, hay bấm con mắt ở màn hình khóa, thì bộ gõ không còn tự bỏ dấu vào mật khẩu. Trước đây có người vì vậy mà không đăng nhập được.',
        'Mật khẩu của bạn đang có chữ tiếng Việt, như "đương"? Bạn đổi sang mật khẩu không dấu trước khi khóa màn hình nhé. Tắt bộ gõ, mở Terminal, gõ passwd rồi nhấn Enter. Bật bộ gõ để gõ mật khẩu cũ, xong tắt đi rồi mới gõ mật khẩu mới hai lần.',
        'Linux Mint có công cụ riêng để lên Mint 27. Chạy công cụ đó trên CaramOS thì máy mất bộ gõ Lotus và nhiều phần của CaramOS, nên từ bản này nó bị khóa.',
        'ISO mới 1.7.0.2: lúc cài, bạn đánh dấu được ô "Mã hóa thư mục chính của tôi". Với các ISO trước, chọn ô này thì trình cài đặt đứng mãi, không cài xong được.',
        'Cũng trong ISO mới: ở câu hỏi cuối trước khi cài, bấm Quay lại rồi vẫn cài tiếp được. Cài xong, rút USB rồi nhấn Enter, máy không còn thỉnh thoảng đứng luôn ở đó.',
        'ISO này còn một lỗi: cài đè lên bản Linux cũ mà không định dạng lại phân vùng thì máy có thể khởi động nhầm nhân cũ, rất chậm hoặc dừng ở màn hình đen. Tài liệu vẫn còn nguyên. Bạn cần cài kiểu này thì đợi ISO bản sau, hoặc nhắn bọn mình để được chỉ cách gỡ.',
      ]],
      // 1.7.0.1: OTA and new ISOs (tag v1.7.0.1, ISO=1): the ISOs of 1.7.0 never were on the download buttons, because
      // their installer let Lotus change a shown password (Cinnamon). Online once the two ISOs have been tried; computers
      // get the update from the PPA the same evening. The text follows the release notes of the tag.
      ['1.7.0.1', 'Gỡ kẹt cập nhật cho máy có VirtualBox, thêm chuột phải trong menu Start', [
        'Máy có VirtualBox, màn hình cắm qua USB (DisplayLink) hay vài loại USB Wi-Fi Realtek: gần đây có máy cài gì cũng báo lỗi, vì driver chưa chạy được với nhân Linux mới. Máy đang bị như vậy sẽ tự hết sau lần cập nhật hệ thống tới, driver vẫn dùng được.',
        'Máy khác có những driver này cũng không còn bị kẹt khi tự cập nhật: máy giữ nhân đang dùng cho tới khi driver chạy được với nhân mới, các bản vá khác vẫn cài bình thường. Trung tâm cập nhật cho bạn biết máy đang chờ driver nào.',
        'Menu Start kiểu Windows và Launchpad kiểu macOS: bấm chuột phải vào một app là có Đưa ra màn hình nền và Gỡ cài đặt, giống menu Start của CaramOS.',
        'Bản Xfce: mở menu Start của CaramOS bằng phím Windows rồi bấm một lần là app mở ngay. Gõ liền "maytinh" cũng tìm ra Máy tính. Chữ trên màn hình nền giờ là tiếng Việt hết, như Thùng rác thay cho Trash. Chỉnh thanh tác vụ xong, thanh không còn thỉnh thoảng biến mất tới lần đăng nhập sau.',
        'Đổi giao diện: thử giao diện khác rồi bấm Hoàn tác thì hình nền riêng của bạn vẫn còn như trước. Vừa đổi xong bấm phím Windows là menu Start mở được ngay. Giao diện CaramOS cổ điển giờ chọn được Tối ngay trong CaramOS Looks. Tên biểu tượng trên hình nền sáng màu dễ đọc hơn. Trên bản Cinnamon, đổi giao diện không còn thỉnh thoảng hiện thông báo "Hệ thống vừa bị lỗi".',
        'Trang Có gì mới trong Trung tâm cập nhật tách từng ý thành đoạn riêng cho dễ đọc.',
        'ISO mới 1.7.0.1: trong trình cài đặt, bấm hình con mắt để xem mật khẩu thì chữ bạn gõ vẫn giữ nguyên, bộ gõ tiếng Việt không đổi thành chữ có dấu nữa.',
        'Máy cài mới từ 1.7.0: khi bạn tắt Tự động cập nhật, máy chờ bạn bấm Cập nhật rồi mới lên phiên bản CaramOS mới. Trên bản Cinnamon, biểu tượng của LibreOffice rõ nét ở cả chế độ sáng và tối, biểu tượng trên thanh tác vụ không còn bị cắt khi phóng to 200%.',
      ]],
      // 1.7.0: OTA (tag v1.7.0) and new ISOs. Online only when caramos-ota 1.7.0 can be installed from the PPA. The text
      // is the release notes of the tag, but the line about the power button says which Start menu has it: the one of the
      // CaramOS look. What it says about new installs was seen on the two released ISOs.
      ['1.7.0', 'Cập nhật yên tâm hơn, menu Start tiện hơn', [
        'Màn hình của bạn vẫn như trước khi cập nhật, chỉ có menu Start thêm vài thứ nhiều bạn đã hỏi (xem bên dưới). Những gì bạn đã tự chỉnh vẫn giữ nguyên.',
        'Thay đổi nằm ở bên trong: giao diện và cài đặt có sẵn của CaramOS nay là các gói phần mềm, như mọi ứng dụng khác, thay cho hơn một trăm bước chỉnh máy nối tiếp nhau. Máy cài mới từ 1.7.0 đã dùng cách này. Làm vậy để kiểm tra từng bản cập nhật dễ hơn, và để máy cài mới với máy dùng đã lâu giống nhau.',
        'Máy tắt ngang lúc đang cập nhật thì tới lần kiểm tra sau, máy tự cài nốt. Bản nào cài lỗi thì máy báo một lần rồi chờ bạn bấm cập nhật lại, không tự cài đi cài lại.',
        'Mỗi ngày khi kiểm tra cập nhật, máy nâng cấp luôn những phần mềm mà CaramOS có bản riêng, như bộ gõ Fcitx 5 và Veyon, kể cả khi bạn tắt Tự động cập nhật.',
        'Mỗi ngày CaramOS đếm xem có bao nhiêu máy đang dùng. Mã số để đếm nay tính từ mã máy và địa chỉ card mạng, nên phòng máy cài từ một ổ mẫu không còn bị đếm thành một máy. Máy không gửi hai thứ đó đi. Muốn tắt thì chạy `sudo caramos-ota --stats off`.',
        'Ở giao diện CaramOS, menu Start có nút nguồn cạnh ô tìm kiếm: Ngủ, Khởi động lại, Tắt máy, Đăng xuất. Bấm chuột phải vào một app trong menu này thì có thêm Đưa ra màn hình nền và Gỡ cài đặt.',
        'Bản Cinnamon: gõ tìm trong menu Start rồi bấm vào kết quả thì app hay file mở ngay. Trước đây, lúc menu còn đang tìm file, bấm hay bị trượt. Mở app Lịch rồi đổi giao diện cũng không còn làm màn hình rơi vào chế độ dự phòng.',
        'Bản Xfce: lần đầu bấm Start sau khi đăng nhập, menu hiện nhanh hơn gấp đôi. Menu mở được cả những app hỏi mật khẩu quản trị, như Nguồn Phần mềm. Đổi độ phân giải hay đổi màn hình, thanh tác vụ vẫn vừa khít. Gõ tìm một file rồi bấm vào là mở, kể cả khi menu còn đang tìm.',
        'Cài mới từ ISO 1.7.0.1 trở đi: trình cài đặt của bản Cinnamon gõ được tiếng Việt ở ô tên, và múi giờ chọn sẵn là Việt Nam, không còn là Bangkok, cả khi cài bằng tiếng Anh. Muốn dừng cài đặt giữa chừng thì trình cài đặt hỏi lại rõ ràng rồi thoát, không còn báo lỗi. Sao chép đường dẫn thì luôn đủ tên file, chọn nhiều file cũng chép đủ.',
      ]],
      // 1.6.0.1: OTA only (tag ota-1.6.0.1); the ISO stays 1.6.0.
      ['1.6.0.1', 'Sửa lỗi thanh tác vụ và phím Windows trên bản Xfce', [
        'Bản Xfce: bấm Start xong, các ứng dụng ở giữa thanh tác vụ vẫn sáng và bấm được như thường. Trước đây chúng mờ đi và không mở được gì.',
        'Bản Xfce: tài khoản mới bấm phím Windows là menu Start mở. Tài khoản đang bị lỗi này thì đăng xuất rồi đăng nhập lại là hết.',
        'Bản Xfce: thử kiểu Windows, macOS rồi chọn lại CaramOS thì hình nền cũng về lại như cũ.',
        'Bản Xfce: góc nóng đã chọn trong CaramOS Looks vẫn chạy sau khi khởi động lại máy.',
        'Bản Cinnamon: đổi độ bo góc hay viền cửa sổ trong CaramOS Looks thì các cửa sổ đang mở đổi theo ngay.',
        'Bản Cinnamon: menu Start mở nhanh hơn ở lần đầu sau khi đổi giao diện.',
        'Màn hình 4K để cỡ 200 %: ảnh chụp bằng phím PrtSc đúng cỡ màn hình, không còn phần đen.',
        'Ô tìm trong bảng Super+V đã có chữ tiếng Việt.',
      ]],
      // 1.6.0: OTA (tag v1.6.0) and new ISOs. CaramOS Looks ships as a beta (owner, 22/12/2026). At the release also change
      // server/release.js VERSION, RELEASE_DATE, the ISO sizes and the link preview.
      ['1.6.0', 'CaramOS Looks (beta): đổi giao diện theo ý thích', [
        'CaramOS Looks có sáu giao diện, sáng và tối: CaramOS mới, CaramOS cổ điển, kiểu Windows, macOS, Hyprland và Unity. Mở CaramOS Looks trong menu Start để chọn, rồi chỉnh thêm thanh tác vụ, biểu tượng, hình nền.',
        'Máy đang chạy CaramOS giữ nguyên giao diện. Lần đăng nhập sau có một lời mời dùng thử, không thích thì bỏ qua. Máy cài mới mở lên bằng giao diện CaramOS mới.',
        'CaramOS Looks đang là bản beta. Thấy lỗi hay chỗ chưa ưng, bấm dấu hỏi ở góc phải thanh tác vụ rồi chọn Góp ý.',
        'Máy cài mới có một cửa sổ Chào mừng: xem driver, chọn giao diện, rồi mở App Center để chọn ứng dụng.',
        'Control Center: danh sách Wi-Fi và Bluetooth mở mượt hơn.',
        'Bảng Super+V (những gì đã sao chép) tối hoặc sáng theo giao diện của máy.',
        'Lịch âm: mùng một và ngày rằm có màu cam ở mọi chỗ.',
        'Các ứng dụng của CaramOS có biểu tượng mới.',
        'Kiểm tra driver: các nút không còn tràn ra ngoài khung khi thu nhỏ cửa sổ.',
      ]],
      // 1.5.4.12: OTA only (tag ota-1.5.4.12); the ISO stays 1.5.4. Tickets H-1269, H-1273.
      ['1.5.4.12', 'Bản Xfce nhẹ thêm 31 MB, chuột phải có New ▸ Folder như sách', [
        'Bản Xfce: Trung tâm điều khiển (âm lượng, mạng, pin, lịch ở đồng hồ) được viết lại và chạy ngay trong thanh tác vụ. Máy 2 GB bớt khoảng 31 MB RAM, giao diện và cách dùng giữ nguyên. Có hiệu lực từ lần đăng nhập sau.',
        'Bản Xfce: chuột phải ra màn hình nền có mục New, trong đó Folder đứng đầu, rồi đến các mẫu Word, Excel, PowerPoint, đúng như sách Tin học. Máy dùng tiếng Việt thấy "Mới ▸ Thư mục".',
        'Gỡ "Fcitx 5" trong menu Start không còn xoá luôn bộ gõ tiếng Việt.',
        'Menu chỉ còn App Center để cài ứng dụng: Trình quản lý phần mềm của Linux Mint được ẩn khỏi menu.',
        'Con trỏ chờ quay đều, không còn vừa quay vừa giật.',
        'Bản Cinnamon: bấm Trung tâm điều khiển là bảng hiện ra ngay, không còn khựng.',
        // App Center 1.4.3.1 (tag v1.4.3.1, 22/12) reaches every computer at the daily check, whatever its CaramOS version.
        'Ngày 22/12, App Center lên bản 1.4.3.1, máy tự nhận trong vòng một ngày. Mục mới "Tìm hộ người khác" cho thấy mọi người đang cần app nào. Bấm vào một app để gợi ý app dùng được, hoặc viết cách bạn đã cài. Bạn nhờ tìm app mà có người trả lời thì App Center báo cho bạn.',
      ]],
      // 1.5.4.11: OTA only (tag ota-1.5.4.11); the ISO stays 1.5.4. Tickets H-1268, H-1269, H-1272.
      ['1.5.4.11', 'Âm lịch trở lại trên bản Cinnamon, Trung tâm cập nhật hết báo lỗi oan', [
        'Trên bản Cinnamon, máy nào cập nhật Cinnamon cùng một lượt với CaramOS (ví dụ bằng Trình quản lý cập nhật của Mint) thì lịch ở thanh tác vụ mất ngày âm lịch, cùng vài chỉnh sửa khác của CaramOS như dấu chấm dưới ứng dụng đang mở. Bản này đưa chúng trở lại sau khi bạn đăng nhập lại.',
        'Lúc có chương trình khác đang cài phần mềm, Trung tâm cập nhật chờ chương trình đó xong rồi kiểm tra tiếp, không báo lỗi và mời nhờ giúp đỡ như trước. Chờ quá 2 phút thì Trung tâm cập nhật nói rõ lý do và có nút Thử lại.',
        'Bản Cinnamon: mở nhiều ứng dụng thì nhóm ứng dụng ở giữa thanh tác vụ không bị ép nhỏ, các nút không chồng lên nhau nữa, từ lần đăng nhập sau.',
        'Ở màn hình đăng nhập, nút quay lại cạnh danh sách môi trường làm việc có nền tối, dễ thấy hơn.',
        'Khung nhập của Góp ý & hỗ trợ giữ góc bo tròn. Báo cáo gửi kèm có thêm thông tin về bộ gõ tiếng Việt, để bọn mình tìm ra lỗi gõ nhanh hơn.',
        // App Center 1.4.3 (tag v1.4.3, 15/12) reaches every computer at the daily check, whatever its CaramOS version.
        'Ngày 15/12, App Center lên bản 1.4.3, máy tự nhận trong vòng một ngày. App Center có thêm Waydroid để chạy app và game Android trong một cửa sổ: tìm "giả lập android" trong App Center, bấm Cài đặt, rồi bấm Waydroid trong menu. Bấm đúp tệp APK là cài app vào Android. Waydroid không có Google Play, nên game cần tài khoản Google, game có chống gian lận và game chỉ làm cho chip điện thoại thường không chạy. Máy cần RAM từ 4 GB.',
      ]],
      // 1.5.4.10: OTA only (tag ota-1.5.4.10); the ISO stays 1.5.4. Only the Xfce edition changes.
      ['1.5.4.10', 'Bản Xfce nhẹ hơn khoảng 25 MB RAM', [
        'Trên bản Xfce, menu Start, thanh ứng dụng, khay hệ thống và Trung tâm điều khiển giờ chạy chung trong thanh tác vụ, không còn mỗi thứ một tiến trình riêng. Máy 2 GB đỡ được khoảng 25 MB RAM lúc đăng nhập, mọi thứ dùng như cũ.',
        'Nếu thanh tác vụ gặp lỗi và tắt, máy tự mở lại nó cùng các mục trên đó trong vài giây.',
        'Thay đổi có hiệu lực từ lần đăng nhập sau. Bản Cinnamon không đổi gì.',
      ]],
      // 1.5.4.9: OTA only (tag ota-1.5.4.9); the ISO stays 1.5.4.
      ['1.5.4.9', 'Máy tự cài bản vá của Ubuntu, Firefox và kernel', [
        'Trước đây Trình quản lý cập nhật của Linux Mint giữ lại các bản vá của Ubuntu, nên nhiều máy chưa nhận được bản vá bảo mật, Firefox mới hay kernel mới. Từ bản này, mỗi ngày một lần CaramOS tự cài các bản vá đó khi máy đang cắm sạc và mạng không tính dung lượng. Lần đầu máy cài bản vá bảo mật trước, phần còn lại cài dần trong vài ngày sau. Máy không gỡ ứng dụng nào và giữ nguyên cài đặt của bạn.',
        'Trung tâm cập nhật có thêm công tắc Tự cài bản vá hệ thống, bật sẵn. Tắt đi thì máy không tự cài nữa. Công tắc Tự động cập nhật vẫn chỉ lo bản CaramOS như trước.',
        'Cài kernel mới xong, máy báo khởi động lại khi tiện và có nút Khởi động lại. Máy không bao giờ tự khởi động lại. Máy dùng driver NVIDIA cũ chưa có bản cho kernel mới thì giữ kernel cũ.',
        'Trình quản lý cập nhật của Linux Mint không còn chạy nền và không còn trong menu, máy đỡ được khoảng 50 MB RAM.',
        // App Center 1.4.1 (tag v1.4.1, 14/12) reaches every computer at the daily check, whatever its CaramOS version.
        'Ngày 14/12, App Center lên bản 1.4.1, máy tự nhận trong vòng một ngày. App Center hết tự tắt khi mở trang Khởi động cùng máy hay Thành phần hệ thống. Ứng dụng cần gói của Ubuntu, như HeidiSQL, giờ cài được cả trên máy lâu chưa cập nhật danh sách gói. Mở bộ cài LineInst.exe thì LINE trong App Center hiện đầu tiên. Các máy nhân bản trong phòng máy không còn ghi đè bản sao lưu ứng dụng của nhau. Hàng Ứng dụng nổi bật thôi hiện game. Khi máy đang tự cài bản vá hệ thống, App Center chờ xong rồi mới cài ứng dụng.',
        // App Center 1.4.2 (tag v1.4.2, 14/12), also through the daily check.
        'Cũng trong ngày 14/12, App Center lên bản 1.4.2. Trang app có số sao và đánh giá từ trang ứng dụng VNLF; đăng nhập tài khoản VNLF là viết đánh giá, trả lời hay bấm Hữu ích được ngay trong App Center. App có ở nhiều nơi (bản của hãng, kho Ubuntu, Flathub) thì trang app liệt kê đủ, nơi nên cài nằm trên cùng và được chọn sẵn; đã cài rồi vẫn đổi sang nơi khác được. Mở tệp .deb hay AppImage tải về bằng App Center (bấm chuột phải, chọn Mở bằng) thì thấy app đó là gì, cài thêm những gì; App Center có sẵn app đó thì mời cài bản tự cập nhật trước. AppImage chạy thử được mà không cần cài.',
      ]],
      // 1.5.4.8: OTA only (tag ota-1.5.4.8); the ISO stays 1.5.4. App Center 1.4.0 (tag v1.4.0) ships the same day and
      // reaches every computer at the daily check, whatever its CaramOS version.
      ['1.5.4.8', 'App Center 1.4 thêm 64 ứng dụng, menu Start có thư mục CaramOS', [
        'App Center lên bản 1.4, máy tự nhận trong vòng một ngày. Có thêm 64 ứng dụng, phần lớn cài thẳng từ hãng: trợ lý AI như ChatGPT, Claude, Ollama, LM Studio; công cụ lập trình như VS Code, Zed, Android Studio; nhắn tin công việc như Slack, Signal, Mattermost; cùng Docker, Postman, DBeaver, Dropbox, TeamViewer, Ventoy. Ứng dụng nào cũng ghi rõ nguồn cài. Bản do cộng đồng đóng gói thì App Center nói rõ ai đóng gói và hỏi lại trước khi cài.',
        'Tìm không ra ứng dụng thì bấm Nhờ tìm app: cộng đồng Vietnam Linux Family tìm giúp, có câu trả lời là App Center báo, ứng dụng đã có thì cài luôn. Ứng dụng nào cài không được, mở không lên hay ghi sai thông tin thì bấm Báo cáo app. App Center gửi kèm nhật ký cài đặt đã xoá thông tin cá nhân, và cho bạn xem trước những gì sẽ gửi.',
        'Đăng nhập tài khoản VNLF ngay trong App Center để sao lưu danh sách ứng dụng vào tài khoản: sang máy mới, đăng nhập là cài lại được. Bật Tự động sao lưu thì mỗi lần bạn cài hay gỡ, App Center tự lưu lại.',
        'App Center có thêm các trang Lịch sử (cài, gỡ, cập nhật gì trong 90 ngày, lỡ tay gỡ thì bấm Cài lại), Dọn dẹp để lấy lại chỗ trống trên ổ đĩa, Khởi động cùng máy và Đang chạy. Gõ việc cần làm như "quản lý học sinh" hay "chat công ty" cũng tìm ra ứng dụng. App Center giờ dùng chưa tới một nửa RAM so với trước: mở trên máy 4 GB chỉ tốn khoảng 62 MB.',
        'Menu Start có thêm thư mục CaramOS, gom mọi ứng dụng của CaramOS: Trung tâm cập nhật, App Center, Kiểm tra driver, Phòng máy, Góp ý & hỗ trợ, Hàng đợi in… Các ứng dụng vẫn nằm ở nhóm cũ như trước.',
        'Trung tâm cập nhật có giao diện mới. Trung tâm cập nhật, Kiểm tra driver và App Center có biểu tượng riêng. Trên màn hình lớn, cửa sổ phóng to của Trung tâm cập nhật, Kiểm tra driver, CaramOS Doanh nghiệp và Ký PDF dùng gần hết bề ngang, không còn là một cột hẹp ở giữa. Tự cập nhật xong mà cần khởi động lại thì trang báo xong có sẵn nút Khởi động lại. Nút Khởi động lại của Kiểm tra driver giờ chạy được cả trên bản Xfce.',
        'Máy chưa có driver card đồ họa (CPU phải tự vẽ màn hình, như máy ảo) chạy nhẹ hơn: bản Cinnamon tắt hiệu ứng động một lần cho mỗi tài khoản, muốn thì bật lại trong Cài đặt; ứng dụng GTK 4 vẽ theo cách nhẹ hơn. Trên máy từ 8 GB RAM trở xuống, mỗi cửa sổ ứng dụng của CaramOS nhẹ đi khoảng 50 MB. Biểu đồ của System Monitor chỉ còn tốn khoảng một nửa CPU.',
        'Phòng máy lên Veyon 4.11.7, vá ba lỗi bảo mật nặng. Bài thu về nằm trong thư mục Veyon của giáo viên, mỗi lần thu một thư mục riêng. Chỉ máy đã cài Veyon bằng Phòng máy mới cập nhật; phòng và mã ghép nối giữ nguyên.',
        'CaramOS Doanh nghiệp và Ký số (trên máy có cài) cũng có giao diện mới. Trên bản Xfce, Ký PDF và Kiểm tra chữ ký giờ hiện đúng biểu tượng ở thanh tác vụ.',
        'Hiệu ứng động và cách vẽ của ứng dụng GTK 4 đổi từ lần đăng nhập sau.',
      ]],
      // 1.5.4.7: OTA only (tag ota-1.5.4.7); the ISO stays 1.5.4.
      ['1.5.4.7', 'Hộp thoại Mở tệp, Lưu tệp vừa màn hình trên bản Xfce', [
        'Bản Xfce: trên màn hình cao 768 hay 800 điểm ảnh (nhiều laptop và máy phòng máy), hộp thoại Mở tệp, Lưu tệp của Firefox, Chrome và nhiều ứng dụng khác mở cao quá màn hình, nên nút Lưu, Hủy, Mở nằm khuất dưới mép. Giờ hộp thoại mở vừa màn hình, từ lần đăng nhập sau. Ai đã tự kéo hộp thoại về một cỡ vừa màn hình thì giữ nguyên cỡ đó.',
        'Bản Cinnamon không có gì đổi.',
      ]],
      // 1.5.4.6: OTA only (tag ota-1.5.4.6); the ISO stays 1.5.4.
      ['1.5.4.6', 'Đổi Chế độ tối không còn làm máy đứng, ngày tháng viết kiểu Việt', [
        'Trên bản Cinnamon, bật hay tắt Chế độ tối, đổi chủ đề hay bộ biểu tượng có lúc làm cả màn hình đứng im khoảng 25 giây. Giờ máy đổi xong trong chưa tới một giây, từ lần đăng nhập sau khi cập nhật.',
        'Máy có màn hình cảm ứng: vuốt ngón tay trong Firefox giờ cuộn trang, không còn bôi đen chữ.',
        'Ngày tháng viết đúng kiểu Việt: màn hình khoá ghi "Thứ năm, 10 tháng 12" thay cho "Thứ năm, Tháng 12 10", đồng hồ và lịch thôi viết hoa chữ "tháng" giữa câu. Bản Xfce để giao diện tiếng Anh mà chọn định dạng ngày tiếng Việt thì đồng hồ cũng ghi ngày kiểu Việt. Biểu tượng Files trên màn hình nền giờ tên là "Tệp tin".',
        'Hộp thoại Mở tệp, Lưu tệp của Chrome và các ứng dụng Flatpak trước giờ hiện tiếng Anh (Name, Home, Cancel). Giờ cả hộp thoại là tiếng Việt.',
        'Máy có nhiều tài khoản, như phòng máy hay máy dùng chung trong nhà: tên các tài khoản trên màn hình đăng nhập giờ đọc rõ trên hình nền sáng. Bản Xfce rõ cả lúc khoá máy.',
        'Menu chuột phải hết dính chữ: "Thay đổi hình nềnmàn hình chính" và "Làm trốngThùng Rác" giờ có dấu cách. Chữ V của bộ gõ Lotus không còn biến khỏi khay khi giao diện đổi ngay sau lúc đăng nhập. Flameshot thôi bật bong bóng chào bằng tiếng Anh mỗi lần khởi động. Bản Xfce: danh sách Yêu thích trong menu Start không còn có lúc trống trơn.',
        // App Center 1.3.0 (tag v1.3.0, 10/12) reaches every computer at the daily check, whatever its CaramOS version.
        'Ngày 10/12, App Center có thêm LINE trong mục Liên lạc và họp trực tuyến. Đây là LINE bản cho Windows chạy qua Wine, không phải bản chính thức của LINE (App Center 1.3.0).',
        'Ngày tháng, hộp thoại Mở/Lưu tệp và tên trên màn hình đăng nhập đổi từ lần đăng nhập sau.',
      ]],
      // 1.5.4.5: OTA only (tag ota-1.5.4.5); the ISO stays 1.5.4.
      ['1.5.4.5', 'Tạo được VPN OpenConnect từ Control Center', [
        'Cần vào VPN OpenConnect (Cisco AnyConnect) của cơ quan hay trường học: cài OpenConnect trong App Center, rồi mở Control Center > VPN > "Mở cài đặt VPN". Trên bản Cinnamon, nút này giờ mở cửa sổ "Kết nối mạng": bấm dấu +, chọn Cisco AnyConnect or OpenConnect, bấm Create… rồi điền địa chỉ máy chủ. Trước đây nút này mở cửa sổ Mạng, chọn OpenConnect thì báo không tải được trình chỉnh sửa kết nối VPN. Nút mới có tác dụng từ lần đăng nhập sau.',
      ]],
      // 1.5.4.4: OTA only (tag ota-1.5.4.4); the ISO stays 1.5.4.
      ['1.5.4.4', 'App Center 1.0, hàng đợi in, chụp màn hình hẹn giờ', [
        // App Center 1.0 (tag v1.0.0, 7/12) reaches every computer at the daily check, whatever its CaramOS version.
        'Ngày 7/12, App Center lên bản 1.0, máy tự nhận trong vòng một ngày. Bên trái giờ có bốn mục: Gợi ý, Tìm ứng dụng, Đã cài và Cập nhật. Đã cài liệt kê mọi thứ trên máy bằng tên dễ hiểu, chia hai thẻ Ứng dụng của bạn và Hệ thống. Mỗi thứ có trang riêng ghi cài từ đâu, phiên bản, dung lượng, RAM, kèm nút Cập nhật, Cài lại, Gỡ; dịch vụ chạy nền thì bật, tắt và xem nhật ký được. Trước khi gỡ, App Center nói rõ thứ gì đi kèm và dịch vụ nào dừng, không cho gỡ phần máy cần để chạy. Mục Cập nhật cập nhật ngay từng ứng dụng hay tất cả, có lịch sử cập nhật. Muốn máy khác có đủ ứng dụng như máy này thì xuất danh sách ra tệp, mang sang máy kia mở ra rồi bấm cài.',
        // App Center 1.1 (tag v1.1.0, 7/12), also through the daily check.
        'Cũng trong ngày 7/12, App Center lên bản 1.1. Trang Gợi ý không còn chọn sẵn ứng dụng nào: mỗi nhóm là một danh sách ô vuông, gập lại cho gọn, bấm vào tên nhóm để mở ra rồi đánh dấu những cái bạn cần. Bộ văn phòng có thêm CHITUP Office, bộ văn phòng của người Việt làm, mở được tệp Word, Excel, PowerPoint và PDF, chạy không cần mạng. CHITUP miễn phí cho cá nhân, kích hoạt cho 1 máy; mã nguồn đóng.',
        // App Center 1.2 (tag v1.2.0, 8/12), also through the daily check.
        'Ngày 8/12, App Center lên bản 1.2. Tìm ứng dụng giờ tìm ngay trên máy: gõ không dấu cũng ra ("van phong" ra "văn phòng"), ứng dụng có tên khớp với chữ bạn gõ xếp lên đầu, và gõ bằng Lotus thì tìm luôn theo chữ đang gõ dở, không phải chờ dấu cách. Tìm ra ít quá thì App Center hỏi thêm trang apps, nơi đọc cả phần mô tả dài: gõ "teamviewer" ra RustDesk. Biểu tượng hiện nhanh hơn; ứng dụng đang cài hiện phần trăm ở thanh bên và trên ô của nó. Trên màn hình Full HD, cửa sổ mở to hơn, ứng dụng xếp tối đa ba cột.',
        'Lỡ in vào máy in chưa bật hay chưa cắm, lệnh in cũ cứ nằm chờ ở đó. Giờ mở menu, gõ "hàng đợi in" là thấy lệnh in của mọi máy in, hủy hay chuyển sang máy in khác được ngay. Trên bản Cinnamon, lúc có lệnh in đang chờ, cạnh đồng hồ hiện thêm hình máy in kèm số lệnh in, bấm vào là mở Hàng đợi in.',
        'Bản Xfce chụp được màn hình cả lúc đang mở menu: bấm Ctrl+PrtSc rồi mở menu, máy kêu tích mỗi giây, tới giây thứ 5 thì chụp cả màn hình và chép vào bộ nhớ tạm. Cả hai bản đều có thêm mục "Chụp màn hình sau 5 giây" trong menu.',
        'Phòng máy lên Veyon 4.11.6: hết lỗi Veyon chạy nặng máy sau khi mạng rớt, và Chiếu màn hình (Demo) hiện đủ cả màn hình khi máy giáo viên để tỉ lệ hiển thị trên 100%. Phòng và mã ghép nối giữ nguyên.',
        'App Center không còn tự chọn lại những ứng dụng gợi ý bạn đã bỏ chọn. Có thêm nút Bỏ chọn tất cả, và liên kết tìm thêm ứng dụng nằm ngay đầu trang (App Center 0.7.3).',
      ]],
      // 1.5.4.3: OTA only (tag ota-1.5.4.3); the ISO stays 1.5.4.
      ['1.5.4.3', 'Cài và gỡ được WPS Office trên máy tiếng Việt', [
        'Trên máy cài bằng tiếng Việt, cài WPS Office trong App Center trước đây dừng giữa chừng. Từ đó mọi lần cài ứng dụng hay cập nhật khác đều báo lỗi, và gỡ WPS cũng không được. App Center 0.7.2 đã sửa lỗi này, còn bản cập nhật này tự cài nốt WPS trên máy đang bị kẹt.',
      ]],
      // 1.5.4.2: OTA only (tag ota-1.5.4.2); the ISO stays 1.5.4.
      ['1.5.4.2', 'Máy còn ở CaramOS 1.0 lên được bản mới ngay khi đang dùng', [
        'Máy còn ở CaramOS 1.0 trước đây chỉ cài được bản mới lúc bật máy. Nếu lúc đó mạng chưa kịp vào, nhất là Wi-Fi chỉ kết nối sau khi đăng nhập, máy bỏ qua và cứ đứng ở bản cũ. Từ bản này, máy cài được ngay khi bạn đang dùng. Thanh tác vụ mới, gõ tiếng Việt ngay và biểu tượng App Center hiện từ lần đăng nhập sau.',
        'Máy nhân viên CaramOS Doanh nghiệp hiện đúng tên máy quản lý mới sau khi chuyển vai trò sang máy khác (CaramOS Doanh nghiệp 0.4.1).',
        'Khi máy biết có bản mới mà chưa cài được, lần đếm máy hằng ngày gửi kèm lý do, ví dụ lúc bật máy chưa có mạng, để nhóm phát triển biết mà sửa. Không gửi gì khác. Muốn tắt hẳn việc đếm máy: chạy `sudo caramos-ota --stats off`.',
      ]],
      // 1.5.4.1: OTA only (tag ota-1.5.4.1); the ISO stays 1.5.4.
      ['1.5.4.1', 'Thống kê số máy hằng ngày biết thêm máy dùng ở trường hay ở công ty', [
        'Mỗi ngày một lần, máy vẫn báo cho trang CaramOS rằng máy đang được dùng, kèm phiên bản và bản Cinnamon hay Xfce. Từ bản này, máy báo thêm nó thuộc Phòng máy (máy giáo viên hay học sinh), thuộc CaramOS Doanh nghiệp (máy quản lý hay nhân viên), hay không thuộc nhóm nào.',
        'Các máy cùng một phòng máy, hoặc cùng một công ty, gửi kèm một mã nhóm giống nhau để biết mỗi nơi có bao nhiêu máy. Mã này đổi mỗi ngày và không chứa tên trường, tên công ty hay tên máy. Không gửi gì khác.',
        'Muốn tắt hẳn việc đếm máy: chạy `sudo caramos-ota --stats off`.',
      ]],
      // 1.5.4 (3/12): OTA (tag ota-1.5.4) and an ISO (tag v1.5.4) on the same commit; VERSION in server/release.js names it.
      ['1.5.4', 'Ứng dụng của CaramOS tự lên bản mới, loa màn hình không còn to hết cỡ lúc bật máy', [
        'CaramOS Doanh nghiệp, Ký số và plugin thanh tác vụ Xfce giờ tự lên bản mới cùng CaramOS, giống App Center, không phải mở Trình quản lý cập nhật nữa. Máy chưa cài ứng dụng nào thì không bị cài thêm.',
        'Máy đã cài CaramOS Doanh nghiệp được nâng lên bản 0.4.0 ngay trong lần cập nhật này. Máy quản lý chuyển được vai trò sang một máy khác qua mạng: vào Sao lưu, bấm Chuyển sang máy khác, rồi nhập mã trên máy mới. Các máy nhân viên tự theo máy mới, không phải ghép lại. Ứng dụng cũng có biểu tượng mới.',
        'Loa màn hình (cắm qua HDMI) và loa USB phát đúng mức trên thanh âm lượng ngay sau khi bật máy. Trước đây có máy phát to hết cỡ cho tới khi kéo thanh âm lượng một lần. Phần này có tác dụng từ lần đăng nhập sau khi cập nhật.',
        'Có file cài mới (ISO 1.5.4) cho cả bản Cinnamon và bản Xfce. Máy đang dùng CaramOS thì nhận bản này qua Update Center, không cần cài lại.',
      ]],
      // 1.5.3.1 also has an ISO (tag v1.5.3.1, 3/12): VERSION in server/release.js names it. The hotfixes before it
      // changed CaramOS's own programs only, with no ISO (docs/release-version-tracking.md).
      ['1.5.3.1', 'Start Menu tìm đúng app, thanh tác vụ Xfce không tự đổi kiểu nữa', [
        'Start Menu (bản Cinnamon) tìm đúng app hơn và nhanh hơn: gõ có dấu hay không dấu đều ra cùng kết quả, "cai dat" ra Cài đặt Hệ thống. Tên tiếng Anh và những từ quen dùng bên Windows như "task manager", "máy in" cũng tìm được.',
        'Gõ tên app chưa cài, như "zalo" hay "chrome", hoặc tên phần mềm Windows, như "word" hay "photoshop": Start Menu hiện mục Cài thêm từ App Center với app làm được việc đó.',
        'Bản Xfce: có máy từng tự đổi sang kiểu thanh tác vụ gốc của Xfce, một thanh ở trên và một dock nhỏ ở dưới. Giờ chuyện đó không xảy ra nữa. Máy nào đã bị đổi thì mở Settings, bấm Khôi phục giao diện CaramOS: thanh tác vụ và menu Start về như lúc mới cài, file, ứng dụng và hình nền giữ nguyên.',
        'Một số máy cài từ CaramOS 1.0.11 trở về trước đứng ở màn hình "Đang cập nhật CaramOS: xong 0/68 bước" gần một tiếng mỗi lần bật máy. Lần bật máy sau khi nhận bản này, máy cập nhật xong trong vài phút rồi vào màn hình đăng nhập như thường.',
        'Có file cài mới (ISO 1.5.3.1). USB chạy thử khởi động nhanh hơn trên máy yếu. Menu khởi động từ USB không còn ô đen. Trình cài đặt ghi đúng tên CaramOS, và nói rõ khi ổ đĩa không đủ chỗ để cài cạnh Windows. Máy mới cài có sẵn App Center 0.7.0.',
      ]],
      ['1.5.2.10', 'Phòng máy: Veyon Master tự tìm lại máy học sinh khi máy đổi địa chỉ IP', [
        'Router cấp cho máy học sinh một địa chỉ IP khác, chẳng hạn sau khi router khởi động lại hay máy tắt vài ngày, thì máy giáo viên tự tìm lại máy đó trong vài phút. Trước đây Veyon Master báo máy đó không kết nối được, hoặc hiện màn hình của máy khác trong ô của nó.',
        'Phần này chạy trên máy giáo viên, máy học sinh không phải làm gì. Cập nhật xong, trên máy giáo viên đóng Veyon Master rồi mở lại một lần. Không phải ghép lại máy nào.',
        'App Center 0.5.2 có hai bản Veyon cho Phòng máy, ở bước Lập trình, Toán, Khoa học và soạn bài giảng: Veyon 4.11 (bản mới) và Veyon 4.7 (bản cũ, như trên CaramOS 1.4). Cài bản nào thì máy dùng bản đó. Thầy cô đổi riêng máy giáo viên hay cả phòng đều được, máy giáo viên và máy học sinh dùng hai bản khác nhau vẫn làm việc với nhau.',
        'App Center có thêm chút màu của CaramOS: nút phụ màu xanh nhạt, vạch cam nhỏ trước tiêu đề mỗi mục.',
      ]],
      ['1.5.2.9', 'Kiểm tra driver có giao diện mới, chút xanh và cam của CaramOS', [
        'Kiểm tra driver được làm lại cho giống App Center: phần cứng của máy xếp thành một danh sách gọn, mỗi dòng ghi Hoạt động, Cần xử lý hay Không hoạt động bằng chữ màu, việc cần làm nằm ngay phía trên.',
        'Kiểm tra driver có biểu tượng mới: con chip có trái khế của CaramOS ở giữa.',
        'Kiểm tra driver, Góp ý & hỗ trợ và Update Center có thêm chút màu của CaramOS: nút phụ màu xanh nhạt thay cho nút xám, vạch cam nhỏ trước tiêu đề mỗi mục.',
        'Cửa sổ nào đang mở thì đóng rồi mở lại để thấy giao diện mới.',
      ]],
      ['1.5.2.8', 'Tự động cập nhật không còn bật Update Center lên lúc đăng nhập', [
        'Khi đã bật Tự động cập nhật, Update Center không còn tự mở lúc đăng nhập chỉ vì có bản cập nhật đang chờ. Máy tự cài khi có mạng, khi cắm sạc, hay ở lần bật máy sau.',
        'Bản cập nhật chờ quá ba ngày thì có một thông báo nhỏ với nút Cập nhật ngay, mỗi ngày nhiều nhất một lần.',
        'Update Center vẫn tự mở khi cần bạn làm gì đó: lần tự cập nhật trước bị lỗi, ổ đĩa gần đầy, hay ba lần bật máy vẫn chưa cài xong.',
        'USB chạy thử và máy có ổ hệ thống đóng băng không còn tự mở Update Center.',
      ]],
      ['1.5.2.7', 'Phòng máy: chiếu đúng màn hình chính, hỏi lại trước khi tắt máy, ghép máy cả khi tường lửa bật', [
        'Máy giáo viên nối thêm máy chiếu hay màn hình thứ hai thì Chiếu màn hình (Demo) mặc định chiếu màn hình chính, nên máy học sinh thấy đầy màn hình. Trước đây Demo chiếu cả hai màn hình cạnh nhau, máy học sinh chỉ hiện hình ở nửa trên, phía dưới đen. Muốn chiếu màn hình khác hay cả hai, bấm mũi tên nhỏ dưới nút Demo rồi chọn.',
        'Bấm Tắt máy, Khởi động lại hay Đăng xuất cho cả phòng thì Veyon Master hỏi lại trước, để không lỡ tay tắt nhầm, kể cả máy giáo viên nếu máy đó cũng nằm trong phòng.',
        'Máy học sinh tìm được máy giáo viên cả khi tường lửa đang bật. Nếu vẫn không thấy, máy học sinh có thể gõ thẳng địa chỉ ghi trên trang ghép nối của máy giáo viên. Trang ghép nối trên máy giáo viên tự mở các cổng cần thiết khi tường lửa bật.',
        'Veyon chỉ được cập nhật trên máy giáo viên; Veyon trên máy học sinh giữ nguyên. Nếu Veyon Master đang mở, đóng rồi mở lại để dùng bản mới.',
        'Máy vừa thêm tài khoản mới khởi động lần đầu nhanh hơn: bộ gõ Lotus không còn bắt hệ thống nạp lại mọi dịch vụ, việc trước đây mất khoảng 13 giây trên máy yếu. Gõ tiếng Việt vẫn như cũ.',
      ]],
      ['1.5.2.6', 'Số phần trăm cạnh thanh âm lượng và độ sáng, bộ gõ tiếng Trung trong App Center', [
        'Trung tâm điều khiển hiện số phần trăm cạnh các thanh âm lượng, micrô, độ sáng và độ sáng của từng màn hình, trên cả hai bản. Khung bật lên vẫn rộng như cũ. Bản Xfce thấy ngay sau khi cập nhật, bản Cinnamon thấy từ lần đăng nhập sau.',
        'Bản Xfce: thêm đồng hồ của Xfce (Clock) vào thanh tác vụ thì đồng hồ có lịch âm tạm ẩn, để không có hai đồng hồ. Gỡ Clock ra thì đồng hồ có lịch âm hiện lại ngay; trước đây phải chờ tới lần đăng nhập sau.',
        'Ứng dụng Máy tính ngăn chữ số của số dài theo hàng nghìn, theo định dạng số của máy: máy dùng tiếng Việt hiện 1.234.567,5. Ai đã tự tắt tùy chọn này thì vẫn giữ nguyên.',
        'App Center 0.5.1 có thêm Bộ gõ tiếng Trung (Pinyin) ở bước Tiện ích thường dùng, không chọn sẵn; tải về khoảng 37 MB. Cài xong, đăng xuất rồi đăng nhập lại, bấm chuột phải vào biểu tượng bộ gõ trên thanh tác vụ, chọn Cấu hình, bỏ chọn ô “Only Show Current Language” để thấy Pinyin rồi thêm vào danh sách. Ctrl+Shift+F chuyển giữa chữ giản thể và phồn thể.',
        'Trung tâm cập nhật có thêm ghi chú của 1.5.2.1 và 1.5.2.2: máy cập nhật từ 1.5.2 thấy đủ ghi chú từ 1.5.2.1 tới 1.5.2.6.',
      ]],
      ['1.5.2.5', 'Trung tâm cập nhật ghi rõ mỗi bản cập nhật nhỏ thay đổi gì', [
        'Trung tâm cập nhật và trang “Xem có gì mới” giờ hiện tiêu đề và ghi chú của từng bản cập nhật nhỏ mà máy nhận, như 1.5.2.3, 1.5.2.4 hay 1.5.2.5. Trước đây Trung tâm cập nhật không hiện ghi chú của các bản này; có bản chỉ hiện một dòng “Thông tin phiên bản”.',
        'Máy bỏ qua vài bản rồi mới cập nhật thì thấy ghi chú của từng bản, mỗi bản một dòng.',
      ]],
      ['1.5.2.4', 'Chữ ký số trong App Center: ký và kiểm tra file PDF', [
        'App Center có thêm bước Chữ ký số, với ba phần mềm và không phần mềm nào được chọn sẵn: Ký số CaramOS, VGCA_XeOnline và Ký số đa năng. Hai phần mềm của bên ngoài hiện thông báo những điểm cần biết trước khi cài.',
        'Ký số CaramOS: bấm chuột phải vào file PDF để kiểm tra chữ ký số, hoặc ký bằng USB token. Gói cài kèm một bản OpenSC có thêm bản vá lấy từ dự án OpenSC để đọc token Feitian ePass2003, loại mà phần lớn nhà cung cấp ở Việt Nam phát. Phần ký mới thử bằng token giả lập, chưa thử với token thật.',
        'Chi tiết ở trang Chữ ký số, có đường dẫn ở cuối mỗi trang.',
      ]],
      ['1.5.2.3', 'Máy kiểm tra cập nhật sau mỗi lần mở máy', [
        'Ngoài lần kiểm tra lúc nửa đêm, máy kiểm tra cập nhật khoảng 15 phút sau mỗi lần mở máy. Máy văn phòng hay phòng máy tắt trước nửa đêm giờ nhận bản sửa ngay trong ngày được dùng, không phải chờ tới lần mở máy sau.',
        'Lịch mới có hiệu lực từ lần mở máy đầu tiên sau khi cập nhật.',
      ]],
      ['1.5.2.2', 'Thanh âm lượng bản Xfce hiện đúng sau khi máy tự cập nhật', [
        'Bản Xfce: máy tự cập nhật trong lúc bạn đang dùng thì thanh âm lượng hiện trong một khung cao, thay vì thanh dẹt có số phần trăm, cho tới lần đăng nhập sau. Giờ thanh âm lượng hiện đúng ngay, không cần đăng xuất.',
        'Bản cập nhật nào đổi Trung tâm điều khiển thì Trung tâm điều khiển khởi động lại ngay sau khi cài: đồng hồ và nút Trung tâm điều khiển trên thanh tác vụ tắt đi vài giây rồi hiện lại.',
      ]],
      ['1.5.2.1', 'Máy dùng bản cũ tự lên bản mới; máy Cinnamon không còn thấy mục cập nhật của Xfce', [
        'Máy còn ở CaramOS 1.3.3 trở về trước (các bản 1.0.x, 1.3.0 đến 1.3.3) trước giờ gần như không tự lên bản mới, vì các bản cập nhật cũ chỉ được tự cài khi không ai đăng nhập. Giờ máy cài bản đó ở lần khởi động sau, trước màn hình đăng nhập; màn hình khởi động ghi “Đang cập nhật CaramOS” kèm số bước đã xong, thường mất vài phút.',
        'Việc này chỉ diễn ra một lần duy nhất với mỗi máy dùng bản cũ. Sau đó máy tự cập nhật ngầm trong lúc bạn làm việc như các bản mới.',
        'Máy Cinnamon không còn thấy mục “Thông báo hiện ở góc dưới bên phải”, vốn chỉ dành cho bản Xfce.',
      ]],
      ['1.5.2', 'Cài ứng dụng từ trang web bằng một nút, Phòng máy ổn định, Zalo và Lark không tự đăng xuất', [
        'Trên apps.vietnamlinuxfamily.net, bấm Cài trên CaramOS là App Center mở đúng ứng dụng đó để cài, không phải gõ lệnh. App Center 0.4.0 có thêm nhóm Tin học cho các em (Tux Typing, KTouch, KolourPaint, Klickety và trang tập dùng chuột không quảng cáo), nhóm Lập trình, Toán, Khoa học và soạn bài giảng (eXeLearning, LeoCAD, Polypad), nhóm Phim, nhạc, ảnh và thiết kế (VLC, Spotify, OBS, Kdenlive, GIMP, Inkscape), cùng Obsidian, RustDesk, AnyDesk và OpenConnect cho VPN công ty.',
        'Phòng máy: máy học sinh không tự khóa, tắt màn hình hay ngủ trong giờ học; Veyon tự chạy lại khi bị tắt, nên Veyon Master không còn ô màu cam. Khóa màn hình và Trình chiếu toàn màn hình hiện đúng trên máy học sinh. Máy đã rời phòng máy không tự bật Veyon nữa.',
        'Máy tự đăng nhập, không gõ mật khẩu: Zalo, Lark và trình duyệt giữ đăng nhập, không còn hỏi “Hãy chọn mật khẩu cho chùm chìa khóa mới” hay mật khẩu chùm chìa khóa. Chùm chìa khóa cũ có mật khẩu được cất sang một thư mục riêng, không xóa gì.',
        'Màn hình vẫn tối sau 15 phút không dùng, nhưng khoảng nửa tiếng mới khóa: đi uống nước về không phải gõ lại mật khẩu.',
        'Tự động cập nhật cài được cả lúc bạn đang dùng máy: phần đổi thanh tác vụ hay màn hình nền chờ lần đăng nhập sau mới hiện, không có gì nhảy trên màn hình khi bạn đang làm việc.',
        'Thêm tài khoản Google, Microsoft trong Tài khoản trực tuyến không còn dừng giữa chừng ở Firefox. Góp ý & hỗ trợ gửi kèm thông tin máy (dòng máy, linh kiện, driver, máy in, cách máy khóa và ngủ), nên nhóm hỗ trợ trả lời được ngay mà không phải hỏi lại. Chuyển dữ liệu từ Windows báo rõ khi ổ bị BitLocker khóa và chỉ cách tắt. Màn hình khóa và màn hình đăng nhập dùng phông Be Vietnam Pro.',
        'Mỗi ngày một lần, máy báo cho trang CaramOS rằng máy đang được dùng, kèm phiên bản, bản Cinnamon hay Xfce, và một mã đổi mỗi ngày nên không lần ra được máy nào; ngoài ra không gửi gì. Muốn tắt: chạy `sudo caramos-ota --stats off`.',
      ]],
      ['1.5.1', 'Cập nhật chắc chắn hơn; Thùng rác, Hiện màn hình nền và PrtSc như Windows', [
        'Mở Trung tâm cập nhật là máy hỏi máy chủ ngay, không cần mật khẩu, rồi mới báo. Không kiểm tra được thì nói rõ lý do (mất mạng, mạng công ty chặn) thay vì báo “đã là bản mới nhất”. Lần kiểm tra hằng ngày bị lỗi thì một giờ sau tự thử lại. Máy từng kẹt ở bản cũ vì một câu hỏi trong lúc cập nhật nay tự cập nhật tiếp.',
        'Như Windows, trên cả hai bản: bấm vào mép phải thanh tác vụ để hiện màn hình nền; PrtSc chụp cả màn hình vào bộ nhớ tạm, bấm Ctrl+V để dán vào Zalo hay Word (Super+Shift+S vẫn chọn một vùng); Thùng rác nằm sẵn trên màn hình nền. Bản Xfce có thêm Super+D để hiện màn hình nền và Super+E để mở Tệp.',
        'Khi bật bộ gõ tiếng Việt, mật khẩu không còn hiện ra lúc đang gõ (bản Cinnamon). Tên dưới biểu tượng trên màn hình nền có bóng mờ, đọc rõ cả trên hình nền sáng. Biểu tượng ở khay đổi màu ngay khi bật, tắt Chế độ tối và luôn đứng đúng chỗ.',
        'Bản Cinnamon: chữ V của bộ gõ hiện ngay khi đăng nhập. Trước đây khay hiện chữ A đến khi bấm vào một ô nhập chữ, dù tiếng Việt đã bật, và bấm vào chữ A đó lại tắt tiếng Việt.',
        'Tạo lối tắt trên màn hình cho cả thư mục trong Google Drive, thư mục chia sẻ trong mạng và điện thoại.',
        'Bản Xfce: chép tệp từ màn hình nền rồi dán vào Tệp được; Mở trong Terminal của Tệp chạy; nút Control Center hiện ổ USB đang cắm, kèm nút Tháo an toàn; bật được âm thanh sự kiện trong Appearance.',
        'Gõ fastfetch trong Terminal để xem logo CaramOS cùng thông tin máy. Máy cài mới có phân vùng hệ thống mang tên CaramOS.',
        'CaramOS Doanh nghiệp 0.3.1 (miễn phí): nhân viên thấy thông báo trước khi công ty áp dụng thiết lập; khóa máy, gửi tin nhắn, hỗ trợ từ xa tới máy nhân viên trong vài giây; kết quả cập nhật ghi bằng tiếng Việt; máy nhân bản giữ đúng màn hình nền của người dùng.',
      ]],
      ['1.5.0', 'Tự động cập nhật, chuyển từ Windows sang dễ hơn, âm lịch trên đồng hồ', [
        'Tự động cập nhật, bật sẵn: bản CaramOS mới tự cài trong lúc bạn làm việc, xong thì báo “CaramOS đã cập nhật lên …”. Máy chờ khi dùng mạng tính theo dung lượng, pin dưới 50% chưa cắm sạc, ổ đĩa sắp đầy hoặc đang cài phần mềm khác. Muốn tự bấm cập nhật như trước: mở Trung tâm cập nhật, tắt Tự động cập nhật (cần mật khẩu quản trị), hoặc chạy `sudo caramos-ota --auto-update off`.',
        'Chuyển dữ liệu từ Windows: chép Màn hình nền, Tài liệu, Ảnh, Tải về, Nhạc, Video, tệp nhận qua Zalo, dấu trang Chrome, Edge, Cốc Cốc, thư Outlook (.pst) và phông chữ từ ổ Windows, ổ cứng của máy cũ hay thư mục chia sẻ trên mạng. Máy Windows không bị thay đổi gì, không tệp nào bị ghi đè.',
        'Văn bản cũ gõ bằng .VnTime hay VNI-Times: bấm chuột phải vào tệp, chọn Chuyển mã sang Unicode; tệp mới có “(Unicode)” trong tên, tệp cũ giữ nguyên. Phông Carlito có cùng độ rộng từng chữ với Calibri, nên tài liệu Word, Excel từ Windows không còn xô dòng hay tràn sang trang sau.',
        'Chuột phải ▸ Mới ▸ Văn bản hành chính: công văn, quyết định, tờ trình, báo cáo, thông báo, giấy mời, biên bản và biên bản bàn giao tài sản, trình bày sẵn theo Nghị định 30/2020/NĐ-CP. Mẫu Văn bản Word dùng Times New Roman cỡ 13; tệp mẫu đã có trong thư mục Mẫu giữ nguyên.',
        'Âm lịch trong lịch của thanh tác vụ, trên cả hai bản: bấm vào đồng hồ, dưới mỗi ngày có ngày âm, mùng 1 và rằm tô đỏ, đầu lịch ghi ngày âm hôm nay.',
        'Super+V mở lịch sử clipboard, Super+L khóa máy, Ctrl+Alt+Delete mở hộp đăng xuất, bấm Super rồi gõ là tìm. Trên bản Xfce, tổ hợp có phím Super không còn mở menu Start kèm theo.',
        'Control Center có ô Thanh tác vụ để đặt ứng dụng ở giữa hay bên trái, ô Không làm phiền, và thanh độ sáng cho màn hình rời hỗ trợ DDC/CI; lăn chuột trên biểu tượng của nó để chỉnh âm lượng, mỗi nấc 2, 5 hay 10%. Menu Start và menu chuột phải bo tròn góc.',
        'Trung tâm cập nhật và App Center có giao diện mới; App Center có bước Dùng cho công ty với CaramOS Doanh nghiệp (miễn phí) và Remmina. Máy từ 4 GB RAM trở xuống hoặc chưa có driver card đồ họa: App Center, Kiểm tra driver, Góp ý & hỗ trợ và Phòng máy dùng ít hơn 52–79 MB RAM mỗi ứng dụng. Kiểm tra driver có nút Lưu báo cáo.',
      ]],
      ['1.4.0', 'Bản Xfce cho máy 2 GB và phòng máy ở trường học', [
        'Có thêm bản Xfce, nhẹ hơn, cho máy 2 GB và phòng máy: vừa bật máy, Task Manager báo khoảng 610 MB RAM trên máy 2 GB. Vẫn có thanh tác vụ ba đảo, Control Center, App Center, Kiểm tra driver và bộ gõ tiếng Việt. Giao diện mặc định là tiếng Anh cho khớp với sách Tin học; chọn tiếng Việt lúc cài thì có tiếng Việt.',
        'Tệp: bấm chuột phải chọn Mới ▸ Thư mục (bản Xfce: New ▸ Folder) như Windows và sách giáo khoa, có sẵn mẫu Word, Excel, PowerPoint. Máy cài mới có cây thư mục ở khung bên trái như Windows Explorer.',
        'Phòng máy (Computer Lab): tự cài và thiết lập Veyon hoặc Epoptes để giáo viên xem và điều khiển máy học sinh. Máy giáo viên hiện một mã 6 số; máy học sinh tìm máy giáo viên trong mạng của trường, nhập mã là xong.',
        'App Center có mục Giáo dục: GCompris, Tux Paint, Klavaro, KTurtle, Thonny, Stellarium, TurboWarp (Scratch 3) và GeoGebra 6.',
        'Mở tệp Word, Excel, PowerPoint khi máy chưa có bộ ứng dụng văn phòng: CaramOS gợi ý cài ONLYOFFICE, WPS Office hoặc LibreOffice từ App Center, thay vì chỉ mở thư mục chứa tệp. Tệp .zip mở bằng trình giải nén.',
        'Thanh trượt trong Control Center dài hơn, rãnh của nó hiện rõ ở giao diện tối.',
      ]],
      ['1.3.11', 'Hình nền Việt Nam mỗi ngày, chọn màu cho Control Center', [
        'Hình nền Việt Nam mỗi ngày: mở Cài đặt hệ thống > Hình nền, bấm thư mục Việt Nam mỗi ngày rồi chọn một ảnh. Từ đó mỗi ngày hình nền là một ảnh mới về thiên nhiên, cảnh đẹp, công trình của Việt Nam (45 ảnh từ Wikimedia Commons, có ghi tác giả). Chọn hình nền khác là tắt.',
        'Control Center có ô Màu nhấn: 8 màu có sẵn, theo chủ đề hệ thống, hoặc bấm Màu khác… để tự chọn màu bất kỳ. Máy cập nhật lên 1.3.11 thấy ô này từ lần đăng nhập sau.',
        'Máy khởi động mà không vào được màn hình làm việc (màn hình đen, đứng máy) thì lần bật sau menu khởi động tự hiện 30 giây, có mục Advanced options để vào chế độ khôi phục.',
        'Tệp: bấm chuột phải có thêm Sao chép đường dẫn vào clipboard và Tạo lối tắt trên màn hình; ảnh thu nhỏ hiện cả trên điện thoại, ổ mạng và Google Drive.',
        'USB cài đặt: menu khởi động đếm ngược 10 giây, chữ to hơn, hướng dẫn phím bằng tiếng Việt (máy bật Secure Boot vẫn dùng chữ nhỏ mặc định). Lệnh sudo apt update không còn hiện dòng báo i386 của bộ gõ Lotus.',
      ]],
      ['1.3.10', 'Trung tâm cập nhật báo đúng lý do, Kiểm tra driver bớt báo nhầm', [
        'Lỡ đóng ô nhập mật khẩu khi cập nhật, Trung tâm cập nhật không còn báo "Cập nhật thất bại" mà báo "Chưa cập nhật", kèm nút Thử lại.',
        'Bấm cập nhật khi máy đang tự cập nhật, hay khi đang mở một cửa sổ cập nhật khác, sẽ có thông báo "Đang có một lần cập nhật khác": đợi lần đó xong rồi bấm Thử lại.',
        'Máy in Canon cắm USB mà máy tính không giao tiếp được (cáp lỏng, cổng USB hỏng, cắm qua hub) được báo "Máy in chưa kết nối được" kèm cách đổi cổng, đổi cáp, thay vì đề xuất một driver rồi cài không được.',
        'Laptop dùng card đồ họa Intel GM45 (Mobile 4 Series) không còn bị báo nhầm là card đồ họa chưa có driver.',
      ]],
      ['1.3.9', 'Driver máy in Canon chính hãng cho LBP6300dn và các máy CAPT khác, phím PrtSc chụp màn hình', [
        'Kiểm tra driver cài driver chính hãng của Canon cho các máy Canon dùng CAPT mà captdriver chưa chạy được, như LBP6300dn, LBP3300, LBP5000, LBP6200, LBP7200C. Máy cắm USB: cắm vào là có thông báo, bấm Cài driver của Canon, đồng ý điều khoản của Canon, khoảng một phút sau máy in đã sẵn sàng (22 dòng máy).',
        'Máy in qua mạng LAN (13 dòng có cổng mạng): trong Kiểm tra driver bấm Thêm máy in…, chọn mẫu máy và nhập địa chỉ IP.',
        'Driver được tải thẳng từ máy chủ của Canon và kiểm tra trước khi cài; CaramOS lo hàng đợi in, dịch vụ in tự chạy khi bật máy, rút ra cắm lại vẫn in được, và chặn máy khác trong mạng kết nối vào dịch vụ in. Điều khoản của Canon cho phép dùng cho mục đích cá nhân, phi thương mại.',
        'Bấm PrtSc hoặc Win+Shift+S để chụp màn hình (trước đây hai phím này không có tác dụng): kéo chọn vùng, Ctrl+C để chép ảnh dán vào Zalo hay Messenger, Ctrl+S để lưu vào thư mục Ảnh.',
      ]],
      ['1.3.8', 'Phóng to, thu nhỏ icon Start Menu bằng Ctrl + lăn chuột', [
        'Như trên Windows: mở Start Menu, giữ Ctrl rồi lăn chuột trên danh sách ứng dụng. Lăn lên thì icon to dần, lăn xuống thì nhỏ dần, mỗi nấc một chút.',
        'Icon nhỏ thì mỗi hàng xếp được nhiều ứng dụng hơn (tới 7), icon to thì ít hơn. Cỡ mặc định trông như cũ.',
        'Start Menu vẫn mở, giữ nguyên mục hay kết quả tìm kiếm đang xem, và nhớ cỡ đã chọn cho lần sau.',
      ]],
      ['1.3.7', 'Máy in Canon LBP2900 cài được bằng một nút', [
        'Cắm máy in vào là có thông báo "Máy in chưa có driver". Bấm Xem chi tiết rồi Cài driver máy in, máy in sẽ tự được thiết lập. Trước đây hệ thống gán cho các máy in Canon dùng CAPT một driver PostScript không hợp: lệnh in báo xong mà máy không ra giấy.',
        'Driver là captdriver, mã nguồn mở. Theo captdriver, LBP2900/LBP2900B và LBP3010/LBP3018/LBP3050 chạy được, còn LBP3000, LBP3100 và LBP6000 mới ở mức thử nghiệm. Các máy CAPT khác chỉ chạy với driver của Canon.',
        'Cài driver không được thì màn hình báo lỗi có nút Nhờ giúp đỡ, kèm nhật ký cài đặt. Máy có máy in thì mọi yêu cầu giúp đỡ tự kèm nhật ký máy in, đã bỏ số serial và tên tài liệu.',
        'Rút máy in hay USB Wi-Fi ra không còn bị báo nhầm "Đã xử lý xong vấn đề phần cứng".',
      ]],
      ['1.3.6', 'Trung tâm cập nhật không còn đứng hình khi cập nhật dài', [
        'Lần cập nhật hoàn tất một driver NVIDIA bị cài dở in ra khoảng 49.000 dòng, và cửa sổ Trung tâm cập nhật từng đứng hơn 15 phút. Giờ chừng đó dòng hiện ra trong chưa tới một giây.',
        'Khung nhật ký luôn cuộn tới dòng mới nhất, còn trang kết quả vẫn có đủ nhật ký.',
        'Lần cập nhật lên 1.3.6 vẫn chạy trong cửa sổ của bản đang dùng. Máy có driver NVIDIA cài dở nên chạy sudo dpkg --configure -a trước khi cập nhật; nếu cửa sổ đứng thì cứ để nó chạy xong, đừng tắt máy.',
      ]],
      ['1.3.5', 'Cài driver NVIDIA bằng Kiểm tra driver chạy được trở lại', [
        'Từ 1.3.0, Kiểm tra driver làm lần cài driver NVIDIA dừng giữa chừng, nên sau khi khởi động lại máy không có driver đồ hoạ và màn hình chỉ còn 1024×768. Bản 1.3.5 sửa lỗi này.',
        'Máy đã bị như vậy: mở Terminal chạy sudo dpkg --configure -a rồi khởi động lại. Bản cập nhật 1.3.5 cũng tự sửa lỗi này.',
        'Kiểm tra driver xem ổ đĩa còn đủ chỗ trước khi cài, và nói rõ cần dọn bao nhiêu, ở đâu. Driver NVIDIA có thể kéo theo nhân Linux mới, khi đó phải tải về tới khoảng 1 GB.',
      ]],
      ['1.3.4', 'Bộ gõ giữ cài đặt, Start Menu nhanh hơn, cập nhật không bị chặn', [
        'Cài đặt bộ gõ Lotus bạn chọn (Telex hay VNI, chế độ, kiểm tra chính tả, phím tắt) không còn bị đặt lại mỗi lần đăng nhập, và mỗi phiên bắt đầu ở tiếng Việt (V); bấm Ctrl+Shift để chuyển sang tiếng Anh.',
        'Start Menu ra kết quả ngay khi đang gõ tiếng Việt, và không còn làm đơ máy khi tìm tệp, kể cả trên ổ cứng HDD hay khi có Google Drive gắn trong thư mục Home.',
        'Trung tâm cập nhật không còn bị chặn bởi một nguồn phần mềm hỏng do chương trình khác thêm vào, hay một gói cài dở như Lotus 3.5.6 lỗi hoặc driver NVIDIA 470.',
        'Kiểm tra driver đề xuất driver NVIDIA 580 thay cho 470 (không chạy được trên nhân Linux 6.14 trở lên), và nói rõ khi driver đồ hoạ bị tắt bởi nomodeset hay blacklist.',
        'App Center 0.2.3 cài được ứng dụng khi máy còn gói cài dở, chờ trình cài CaramOS khi chạy thử từ USB, và tải tiếp WPS Office khi máy chủ ngắt giữa chừng.',
      ]],
      ['1.3.3', 'Gõ được tiếng Việt ngay khi đăng nhập', [
        'Trên một số máy mới cài CaramOS 1.3 và khi chạy thử từ USB, bộ gõ Lotus không tự chạy nên gõ chỉ ra chữ không dấu. Giờ bộ gõ tự chạy mỗi lần đăng nhập.',
        'Máy đang bị lỗi chỉ cần bấm Cập nhật ngay trong Trung tâm cập nhật là gõ được liền, không cần đăng nhập lại.',
      ]],
      ['1.3.2', 'Cài được Zalo trở lại, thanh tác vụ gọn lại, báo lỗi kèm nhật ký', [
        'Zalo cho Linux bản mới chạy thẳng trên Linux, không cần Wine nên mở nhanh hơn. App Center 0.2.2 cài bản này; máy đã có Zalo được Trung tâm cập nhật đổi sang, tải ngầm và tự thử lại mỗi ngày nếu mạng chập chờn.',
        'Biểu tượng giữa thanh tác vụ nằm gọn trong khung sau bản cập nhật Cinnamon 6.6.9; từ nay CaramOS tự sửa lại mỗi khi Cinnamon được cập nhật.',
        'Kiểm tra driver không còn làm đứng máy cũ khi chạy thử từ USB, và nói rõ vì sao loa, micro, camera chưa chạy trên máy tính bảng chip Intel Atom như Lenovo Yoga Book.',
        'App Center hay Trung tâm cập nhật cài không được thì nút Nhờ giúp đỡ gửi yêu cầu kèm nhật ký lỗi; chỉ đội VNLF xem được nhật ký, thông tin cá nhân đã được xoá trước khi gửi.',
        'Trình cài đặt không còn dừng ngay khi mở, và không còn khoá việc cài phần mềm khác trong phiên chạy thử.',
      ]],
      ['1.3.1', 'Start Menu và Trung tâm cập nhật toàn tiếng Việt', [
        'Start Menu hiện “Tất cả ứng dụng”, “Biểu tượng cảm xúc” thay cho chữ tiếng Anh; applet thời tiết và các tiện ích mở rộng đi kèm cũng theo ngôn ngữ của máy.',
        'Trung tâm cập nhật: dòng dung lượng của bản cập nhật không còn lẫn chữ tiếng Anh.',
        'App Center 0.2.1: Zalo cho Linux hiện nhãn “Gói cộng đồng”, vì do cộng đồng đóng gói chứ không phải của Zalo.',
      ]],
      ['1.3.0', 'Bản phát hành chính thức đầu tiên: App Center, Kiểm tra driver, Góp ý & hỗ trợ', [
        'App Center: lần đăng nhập đầu tiên chọn bộ văn phòng, trình duyệt, ứng dụng liên lạc và tiện ích, CaramOS tải và cài giúp; gỡ ứng dụng ngay trên thẻ của nó.',
        'Kiểm tra driver: kiểm tra Wi-Fi, mạng dây, đồ họa, âm thanh, Bluetooth, webcam, vân tay, máy in Canon LBP2900; cài driver NVIDIA, Wi-Fi Broadcom và máy in Canon LBP2900 bằng một nút; tự mở ở lần đăng nhập đầu tiên và khi chạy thử từ USB, báo ngay khi cắm máy in cần driver.',
        'Góp ý & hỗ trợ: dấu hỏi trên thanh tác vụ để nhờ giúp đỡ, báo lỗi, góp ý kèm ảnh hoặc video tới cộng đồng VNLF; theo dõi tình trạng và nhận thông báo khi có câu trả lời.',
        'Trung tâm cập nhật thiết kế lại theo màu VNLF, nút Cập nhật ngay luôn ở đáy cửa sổ.',
        'Nhẹ hơn Linux Mint 22.3 gốc: ít dịch vụ nền và ít RAM hơn; earlyoom đóng ứng dụng tốn RAM nhất thay vì để máy đơ; ISO còn 2,8 GB.',
        'WPS Office, Chrome và Zalo không còn cài sẵn mà chọn trong App Center; CopyQ không còn tự chạy; dọn 14 màu biểu tượng thừa (khoảng 1,1 GB).',
      ]],
      ['1.0.20', 'Ngôn ngữ theo đúng lựa chọn, giao diện song ngữ', [
        'Bỏ LC_ALL=vi_VN ép cứng trong /etc/locale.conf: ngôn ngữ chọn trong Cài đặt > Ngôn ngữ được áp dụng, máy cài tiếng Anh không còn bị chèn tiếng Việt (#65).',
        'Control Center, Trung tâm cập nhật và công cụ Audit được dịch bằng gettext; tiêu đề và mô tả cập nhật theo ngôn ngữ của phiên đăng nhập.',
        'Sửa dịch vụ bật bộ gõ Lotus làm treo quá trình khởi động.',
      ]],
      ['1.0.19', 'Menu GRUB mang giao diện CaramOS', [
        'Thay menu GRUB chữ xanh trên nền xanh bằng theme CaramOS, hiện khi máy cài nhiều hệ điều hành hoặc khi giữ Shift/Esc lúc khởi động.',
        'GRUB_THEME người dùng đã tự đặt được giữ nguyên.',
      ]],
      ['1.0.18', 'Chế độ tối, Chế độ nguồn và Zalo mới', ['Thêm ô Chế độ tối vào Control Center: chuyển cả hệ thống sang giao diện tối Cinnamon-Delight-Dark cùng tông màu CaramOS; hình nền mặc định tự đổi giữa Sage Mist và Indigo Night.', 'Thay TLP bằng power-profiles-daemon và thêm ô Chế độ nguồn với ba mức Hiệu năng, Cân bằng và Tiết kiệm pin.', 'Cập nhật Zalo lên 26.10.10 từ kho VN-Linux-Family/zalo-for-linux; máy đã cài được thay Zalo qua OTA, giữ nguyên dữ liệu người dùng.', 'Trả quyền root cho các file hệ thống trong /etc và /usr bị gán cho tài khoản người dùng, và sửa thông báo mời nâng cấp Linux Mint sai trong Báo cáo hệ thống.']],
      ['1.0.16', 'Ghim ứng dụng và dọn Desktop CaramOS', ['Ghim Zalo và Trình quản lý phần mềm vào taskbar Cinnamon khi ứng dụng đã được cài.', 'Giữ WPS Office trên taskbar.', 'Gỡ shortcut mặc định của WPS Office, Zalo và Trình quản lý phần mềm khỏi Desktop nhưng giữ file đã được người dùng tùy chỉnh.']],
      ['1.0.15', 'Bộ hình nền CaramOS mới', ['Cài năm hình nền CaramOS độ phân giải 2048×1152.', 'Buộc Sage Mist làm hình nền cho mọi desktop user và màn hình đăng nhập qua đường dẫn ổn định default.png.', 'Thay bộ sưu tập Linux Mint trong Cinnamon Backgrounds bằng bộ sưu tập CaramOS.']],
      ['1.0.14', 'Taskbar ba dock cho CaramOS', ['Tách taskbar dưới màn hình thành ba dock trái, giữa và phải với khoảng cách đồng đều.', 'Đưa Start Menu CaramOS sang dock trái, ứng dụng ghim/đang chạy sang dock giữa và applet trạng thái sang dock phải.', 'Hiển thị chấm màu dưới icon của ứng dụng đang chạy.']],
      ['1.0.13', 'Thêm Trung tâm điều khiển CaramOS', ['Thêm applet caramos-control-center@caramos cho Cinnamon panel.', 'Bật applet Control Center trên panel cho các user desktop đang có phiên đăng nhập.', 'Bỏ các applet mạng, âm thanh và pin mặc định đã được Control Center thay thế; giữ nguyên mọi applet khác và vị trí hiện có.']],
      ['1.0.12', 'Sửa lỗi hỏi mật khẩu khi đăng nhập', ['Gỡ lệnh enable system service khỏi helper autostart của desktop user để tránh prompt systemd/polkit khi login.', 'Chuyển bước bật fcitx5-lotus-server@USER.service sang root oneshot service.', 'Giữ cấu hình Fcitx5 Lotus, Telex và Preedit trong helper đăng nhập ở mức user.']],
      ['1.0.11', 'Sửa OTA cho user tuỳ chỉnh', ['Phát hành lại OTA để máy đang ở 1.0.10 nhận bản cập nhật mới.', 'Sửa các migration cũ để tự nhận diện user desktop thật thay vì hardcode user caram hoặc mint.', 'Dùng home directory thật khi áp dụng cấu hình Cinnamon, launcher Desktop, Fcitx5 và kích thước icon panel.']],
      ['1.0.10', 'Cập nhật kích thước icon panel Cinnamon', ['Áp dụng thay đổi kích thước icon panel từ PR #62.', 'Đặt icon bên phải panel Cinnamon về 18px trong dconf defaults.', 'Đồng bộ caramos-theme-apply và giữ lại tùy chỉnh kích thước icon của người dùng khi migration.']],
      ['1.0.9', 'Ổn định bộ gõ tiếng Việt Fcitx5 Lotus', ['Thêm cấu hình mặc định ổn định cho Fcitx5 Lotus.', 'Giữ English và Lotus trong menu Fcitx với Ctrl+Shift để chuyển bộ gõ.', 'Đưa Start menu Cinnamon qua Fcitx và khởi động lại Fcitx sau khi áp dụng defaults.']],
      ['1.0.8', 'Ghim Software Manager', ['Áp dụng cập nhật pin Software Manager từ PR #54.', 'Ghim Software Manager vào grouped-window-list mặc định của Cinnamon.', 'Thêm launcher Software Manager ra Desktop cho default user và live user.']],
      ['1.0.7', 'Cập nhật layout panel Cinnamon', ['Áp dụng cập nhật panel layout từ PR #53.', 'Thêm systray, network và sound applets vào panel bên phải.', 'Bỏ weather/cornerbar mặc định và thêm launcher tìm kiếm cho Trung tâm cập nhật CaramOS.']],
      ['1.0.6', 'Slideshow cài đặt CaramOS', ['Thêm asset slideshow Ubiquity riêng của CaramOS từ PR #52.', 'Bổ sung OTA migration để cài slideshow trên hệ thống đã cài.', 'Giữ metadata build dependency tương thích với Launchpad builders.']],
      ['1.0.5.2', 'Chuỗi migration đến CaramOS 1.0.5', ['Phát hành chuỗi OTA migration qua CaramOS 1.0.5.', 'Thêm migration cho MintWelcome branding, ZRAM mặc định, MintReport branding và metadata codename.', 'Gộp release notes nhiều bước, cập nhật dung lượng trong notifier và sửa codename cho add-apt-repository.']],
      ['1.0.2', 'Gói cập nhật CaramOS OTA đầu tiên', ['Thêm package CaramOS OTA updater ban đầu.', 'CLI hỗ trợ check, upgrade, status, repair, rollback và dry-run.', 'Có systemd timer kiểm tra hằng ngày, notifier GTK3 tiếng Việt, pkexec/polkit, transaction state, rollback best-effort và logrotate.']],
    ],
    downloadTitle: `Tải CaramOS ${VERSION}`,
    downloadLead:
      'Bản Cinnamon (2,9 GB) cho máy từ 4 GB RAM. Bản Xfce (2,9 GB) nhẹ hơn, cho máy 2 GB và phòng máy ở trường. Nút tải lấy tệp từ máy chủ của CaramOS trên Cloudflare; không tải được thì dùng link dự phòng trên SourceForge. Tải xong, bạn kiểm tra mã SHA256, ghi ISO ra USB và chạy thử để Kiểm tra driver báo máy có hợp không. Hợp thì bấm biểu tượng Cài đặt CaramOS trên Desktop.',
    downloadButton: 'Bản Cinnamon (2,9 GB)',
    downloadXfceButton: 'Bản Xfce cho máy 2 GB (2,9 GB)',
    checksumsXfce: 'SHA256 bản Xfce',
    requirements: ['Máy 64-bit, UEFI hoặc BIOS', 'RAM từ 2 GB (bản Xfce), khuyên dùng 4 GB', 'Ổ đĩa trống từ 20 GB', 'USB từ 4 GB'],
    supportTitle: 'Giúp thêm người biết tới CaramOS',
    supportLead:
      'Clap cho CaramOS trên Unikorn để thêm nhiều người Việt biết tới nó.',
    supportAction: 'Clap cho CaramOS',
    supportMeta: 'Mỗi lượt clap và badge xếp hạng giúp CaramOS nổi bật hơn trong cộng đồng mã nguồn mở Việt Nam.',
    footer: 'CaramOS là dự án thuộc hệ sinh thái Vietnam Linux Family.',
    ecosystem: [
      ['website', 'Website', 'Bài viết và tin của VNLF.', 'vietnamlinuxfamily.net', 'Official', links.vnlf],
      ['telegram', 'Telegram', 'Tin mới và trao đổi nhanh.', 't.me/vietnamlinuxfamily', 'Community', links.telegram],
      ['discord', 'Discord', 'Hỏi đáp kỹ thuật, bàn về dự án.', 'discord.gg/gVAJDUMC2n', 'Community', links.discord],
      ['facebook', 'Facebook', 'Nhóm hỏi đáp, chia sẻ kinh nghiệm.', 'facebook.com/groups/vietnamlinuxcommunity', 'Community', links.facebook],
      ['apps', 'Kho ứng dụng VNLF', 'Tìm ứng dụng Linux, viết bằng tiếng Việt.', 'apps.vietnamlinuxfamily.net', 'Apps', links.apps],
      ['mirror', 'Mirror', 'Mã nguồn máy chủ phân phối tệp của VNLF.', 'GitHub: mirror', 'Infra', links.mirror],
    ],
    openSource: [
      ['Báo lỗi', 'GitHub Issues, hoặc Góp ý & hỗ trợ trên máy CaramOS.'],
      ['Phát hành', 'GitHub Actions dựng ISO, đưa lên Cloudflare R2 và SourceForge, kèm mã SHA256.'],
      ['Quy tắc ứng xử', 'CODE_OF_CONDUCT.md, theo Contributor Covenant 2.1.'],
    ],
  },
  en: {
    language: 'VI',
    nav: ['Overview', 'Xfce', 'Features', 'Printers', 'Upgrade', 'Release notes', 'Ecosystem', 'Download'],
    heroBadge: `Official release ${VERSION} · Linux Mint 22.3 Cinnamon and Xfce · GPL-3.0`,
    upgradeNotice: `On CaramOS already? Get ${VERSION} without reinstalling`,
    seoTitle: `CaramOS ${VERSION} — a Linux distribution for Vietnamese users`,
    seoDescription: `CaramOS ${VERSION}, the official release based on Linux Mint 22.3 Cinnamon and Ubuntu 24.04 LTS, with a new Xfce edition for 2 GB computers and school labs: Vietnamese and the Lotus input method out of the box, a one-click App Center, Driver Check, Control Center, Feedback & Help and OTA updates.`,
    heroTitle: 'CaramOS — a Linux distribution for Vietnamese users',
    heroLead: `The official ${VERSION} release, built on Linux Mint 22.3 and Ubuntu 24.04 LTS, in two editions: Cinnamon for computers with 4 GB of RAM or more, and the lighter Xfce for 2 GB computers and school labs. Vietnamese and the Lotus input method out of the box, an App Center that installs apps with one click, Driver Check that tells you what the computer is missing, and the Vietnam Linux Family community right on the taskbar.`,
    downloadCinnamon: 'Download Cinnamon',
    downloadCinnamonNote: '2.9 GB, for 4 GB of RAM or more',
    downloadXfce: 'Download Xfce',
    downloadXfceNote: '2.9 GB, for 2 GB computers and school labs',
    mirrorLead: 'Download not working? Use the SourceForge mirror:',
    mirrorCinnamon: 'Cinnamon',
    mirrorXfce: 'Xfce',
    mirrorLink: 'Mirror (SourceForge)',
    featuresCta: 'See the features',
    checksums: 'Cinnamon SHA256',
    releaseDetails: 'Release details',
    heroLightAlt: 'CaramOS at the first login: the App Center and Driver Check',
    heroDarkAlt: 'CaramOS in dark mode, with the Control Center open',
    bannerStackLabel: 'Switch between two CaramOS screenshots',
    otaBadge: 'CaramOS Update Center',
    otaFlowLabel: 'The three steps of an upgrade in the Update Center',
    otaFlow: [
      [`${shots}/update-available-131.webp`, 'The Update Center offers 1.3.1', 'The Update Center tells you when a new release is out.'],
      [`${shots}/update-progress.webp`, 'The Update Center updating CaramOS', 'Click Update and enter your password, and CaramOS does each step.'],
      [`${shots}/update-done.webp`, 'CaramOS updated successfully', 'Then keep working. Your files and apps stay as they were.'],
    ],
    source: 'Source code',
    community: 'Community',
    supportPage: 'Donate',
    statLabels: ['Stars', 'Forks', 'Issues', 'License'],
    contributorsTitle: 'Contributors',
    contributorsLead: 'Loaded straight from the CaramOS repository on GitHub.',
    contributorsFallback: 'The list did not load from GitHub. See the latest one on GitHub.',
    xfce: {
      tag: 'New in 1.4.0',
      title: 'CaramOS Xfce: light enough for 2 GB computers and school labs',
      lead: 'A new edition for computers with 2 GB of RAM, older machines and school computer labs. It is lighter than the Cinnamon edition and keeps everything CaramOS users know.',
      points: [
        'Right after boot, Task Manager shows about 610 MB of RAM on a 2 GB computer; the Cinnamon edition, measured the same way, about 780 MB.',
        'The three-island taskbar, Control Center, App Center, Driver Check, Feedback & Help, Vietnamese typing and the Update Center are all there.',
        'The interface is English by default, with the same words as the Tin học textbooks (New, Folder, Copy, Paste…), so pupils can follow the book. Choosing Vietnamese at install gives a Vietnamese interface; Vietnamese typing works as usual.',
        'Files: right-click and choose New ▸ Folder, with Word, Excel and PowerPoint templates; the left pane is a folder tree like Windows Explorer.',
      ],
      download: 'Download Xfce (2.9 GB)',
      checksums: 'Xfce SHA256',
      stackLabel: 'Switch between the two Xfce screenshots',
      images: [
        [`${shots}/xfce-desktop-140.webp`, 'CaramOS Xfce with the Control Center open at the right of the taskbar'],
        [`${shots}/xfce-files-140.webp`, 'Files on the Xfce edition: right-click New ▸ Folder, with the folder tree on the left'],
      ],
      cards: [
        {
          title: 'Computer Lab: run a class in a few clicks',
          text: 'The Computer Lab tool installs and sets up Veyon (or the lighter Epoptes) so the teacher can watch screens, send messages and control the pupils\' computers. The teacher\'s computer shows a 6-digit code; each pupil\'s computer finds the teacher\'s on the school network, and typing the code is all it takes to join.',
          image: [`${shots}/lab-veyon-140.webp`, 'Veyon Master on the teacher\'s computer showing a pupil\'s screen'],
          overlay: [`${shots}/lab-code-140.webp`, 'The 6-digit pairing code on the teacher\'s computer'],
        },
        {
          title: 'Learning apps in the App Center',
          text: 'The Computer skills for children and Programming, maths, science and lessons steps hold 17 apps, among them GCompris, Tux Paint, Klavaro (typing practice), KTurtle, Thonny (Python), Stellarium, TurboWarp (Scratch 3) and GeoGebra. Nothing is selected in advance, so home computers download only what they need.',
          image: [`${shots}/app-center-edu-150.webp`, 'Learning apps in the App Center (pictured in version 1.5.0)'],
        },
      ],
      note: 'The Computer Lab, the learning apps, New ▸ Folder and the folder tree are in both editions. A computer running the Cinnamon edition does not switch to Xfce by itself; to use Xfce, install it fresh from the Xfce ISO.',
    },
    featuresTitle: 'Is Linux hard to use?',
    featuresLead: 'Not on CaramOS. Installing apps and drivers, changing settings and updating all take a click, with no commands to type. When you are stuck, you ask the community right from the taskbar.',
    // Written on its own, in the same short form as the Vietnamese: the name of the thing, one line, its picture.
    features: [
      {
        id: 'app-center', tab: 'App Center',
        title: 'App Center',
        lead: 'Find an app and click Install: Chrome, VS Code, an office suite. Removing one happens here too.',
        media: { type: 'shot', main: shot('en/app-center', 'The App Center: a search for music apps, each with an Install button, and the installed apps with a Remove item') },
        link: ['See the App Center page →', '/en/app-center/'],
      },
      {
        id: 'driver-check', tab: 'Driver Check',
        title: 'Driver Check',
        lead: 'See which hardware works, and install a missing driver with one click. It runs from the USB stick too.',
        media: { type: 'shot', main: shot('en/driver-check', 'Driver Check: one computer missing its NVIDIA driver, with an install button, and one with every driver in place (sample hardware)') },
        link: ['See the Driver Check page →', '/en/driver-check/'],
      },
      {
        id: 'control-center', tab: 'Control Center',
        title: 'Control Center',
        lead: 'Click the right end of the taskbar for Wi-Fi, Bluetooth, volume, brightness, dark mode and power mode.',
        media: { type: 'shot', main: shot('en/control-center', 'The Control Center open at the right end of the taskbar, with tiles for Wi-Fi, Bluetooth, dark mode and power mode, and the volume sliders') },
      },
      {
        id: 'help', tab: 'Feedback & Help',
        title: 'Feedback & Help',
        lead: 'Click the question mark on the taskbar to ask a question or report a bug. You can attach a screenshot.',
        media: { type: 'shot', main: shot('en/feedback-help', 'Feedback & Help: a question being written, next to a list of answered requests (sample requests)') },
        link: ['See the Feedback & Help page →', '/en/feedback-help/'],
      },
      {
        id: 'island-dock', tab: 'Taskbar',
        title: 'Taskbar and Start menu',
        lead: 'Your everyday apps are pinned in the Start menu. Press Super and type to find an app, a file or a setting.',
        media: { type: 'shot', main: shot('en/start-menu', 'The CaramOS Start menu with its pinned apps, above the taskbar') },
      },
      {
        id: 'look', tab: 'CaramOS Looks',
        title: 'CaramOS Looks',
        lead: 'Six ready-made desktops, in light and dark. Pick one and the whole screen follows. Still in beta.',
        media: { type: 'shot', main: shot('en/looks-quick-pick', 'CaramOS Looks listing CaramOS, CaramOS classic and the Hyprland, macOS, Unity and Windows styles') },
        link: ['See the CaramOS Looks page →', '/en/caramos-looks/'],
      },
    ],
    printers: {
      tag: 'New in 1.3.9',
      title: 'Got a Canon laser printer? One click installs its driver',
      lead: 'Canon CAPT laser printers such as the LBP2900, LBP3300 and LBP6300dn are notoriously hard to set up on Linux. On CaramOS, Driver Check recognises the printer, installs the right driver and creates the print queue. You type no commands.',
      steps: [
        ['Plug in the printer', 'A “The printer has no driver” notification comes up right away.'],
        ['Click install', 'Click the install button in Driver Check and type your password. Canon\'s driver asks you to accept Canon\'s terms first.'],
        ['Print', 'Pick the new printer when you print. It keeps working after a replug or a restart.'],
      ],
      image: [`${shots}/printer-canon-driver-check.webp`, 'Driver Check reports that the Canon LBP6300 printer has no driver, with an Install Canon\'s driver button'],
      models: 'models',
      usbTitle: 'Over USB',
      usbHow: 'Driver Check recognises the printer as soon as it is plugged in.',
      canonGroup: 'Canon\'s own driver',
      newLabel: 'New',
      captGroup: 'Open-source captdriver',
      captSince: 'since 1.3.7',
      experimental: 'experimental',
      networkTitle: 'On the office network',
      networkHow: 'Open Driver Check, click “Add printer…”, pick the model and type the printer\'s IP address.',
      otherTitle: 'A Canon PIXMA inkjet or another brand?',
      other: 'These printers use drivers that come with CaramOS and are not in the lists above. Open Printers from the menu to add the printer, then pick the make and model, for example Canon PIXMA MG8120 or PIXMA iP8720.',
      note: 'Not supported yet: LBP810, LBP3600, LBP5200. CaramOS downloads Canon\'s driver straight from Canon\'s server and checks it before installing. Canon\'s terms allow it for personal, non-commercial use.',
    },
    statsTitle: 'Lighter than stock Linux Mint, no freeze when RAM runs out',
    statsLead: 'Measured on the same virtual machine (4 cores, 6 GB of RAM) as stock Linux Mint 22.3 Cinnamon; RAM 5 minutes after boot.',
    stats: [
      ['2.9 GB', 'installer ISO', 'Linux Mint 22.3: 3.1 GB'],
      ['865 MiB', 'RAM at idle', 'Linux Mint 22.3: 941 MiB'],
      ['0 freezes', 'when RAM runs out, thanks to earlyoom', 'Linux Mint 22.3 froze for 30+ minutes (slow disk)'],
      ['2029', 'security support', 'Ubuntu 24.04 LTS base'],
    ],
    extrasTitle: 'Also built in',
    extrasTab: 'Little extras',
    extras: [
      ['camera', 'Screenshots', 'PrtSc takes the whole screen, ready to paste with Ctrl+V. Super+Shift+S lets you pick an area, draw on it and blur parts.', 'Tools'],
      ['apps', 'Super+V', 'Brings back what you copied, like Win+V on Windows.', 'Tools'],
      ['shield', 'Shortcuts you know', 'Super+L locks the computer, Ctrl+Alt+Delete opens the log out dialog.', 'Tools'],
      ['palette', 'Wallpapers', 'Wallpapers drawn for CaramOS, each in light and dark.', 'Look'],
    ],
    ecosystemTitle: 'VNLF ecosystem',
    ecosystemLead:
      'Official Vietnam Linux Family channels and resources for community discussion, content distribution, and project development.',
    openSourceTitle: 'Open-source project information',
    openSourceLead:
      'We build CaramOS in the open on GitHub, under the GPL-3.0. The repository documents how to contribute, the code of conduct, how the ISO is built and how updates reach users.',
    buildTitle: 'How the ISO is built',
    buildLead:
      'CaramOS remasters an ISO: it unpacks the stock Linux Mint ISO, adds packages, configuration files and the update steps to the file system, then packs it again with squashfs and xorriso.',
    otaTitle: `Upgrade to CaramOS ${VERSION} without reinstalling`,
    otaLead:
      `Computers on CaramOS 1.0.2 or later have the Update Center. It checks for new versions and tells you when ${VERSION} is out; click Update and you are done. Since 1.5.0, new versions install themselves while you work, unless you turn Automatic updates off. Computers still on 1.0.1 run the Update Center installer once.`,
    otaInstallLabel: 'CaramOS 1.0.1 (no Update Center yet):',
    otaInstallHint: 'Run it once, then open “CaramOS Update Center” from the Start Menu.',
    otaUpgradeLabel: 'Upgrade right away, without waiting for the notification:',
    otaUpgradeHint: 'No hurry? Skip this. The Update Center checks every day and tells you when a new version is out.',
    otaCopy: 'Copy command',
    otaCopyInstallLabel: 'Copy Update Center installer command',
    otaCopyUpgradeLabel: 'Copy immediate upgrade command',
    otaCopied: 'Copied',
    otaSteps: [
      ['1.0.2 or later', 'Wait for the Update Center notification and click Update.'],
      ['On 1.0.1', 'Run the Update Center installer command once.'],
      ['Need it now', 'Run sudo caramos-ota --upgrade --yes in a terminal.'],
    ],
    releaseNotesTitle: 'Release notes',
    releaseNotesTab: 'Release notes',
    releaseNotesLead:
      (latest) => `${latest} is the latest release. CaramOS has had official releases since 1.3.0; the 1.0.x releases before it were Open Beta. Scroll the list for the notable changes of each release.`,
    releaseListLabel: 'Releases, scroll for more',
    releaseCurrent: 'Latest',
    releaseScrollHint: 'Scroll for earlier releases ↓',
    initialRelease: ['1.0.1', 'First release', ['The first CaramOS Open Beta for Vietnamese users.', 'Provided a Linux Mint 22.3 Cinnamon base with Vietnamese defaults, CaramOS branding, and essential applications.']],
    releaseNotes: [
      ['1.7.0.4', 'Many small fixes, mostly for Xfce and school labs', [
        'Xfce: the lock screen goes dark after a minute again, IBus works in GTK 3 and GTK 4 programs, and "tẻm" in Start still finds the terminal.',
        'Super+Shift+S and the Control Center’s screenshot button work with Flameshot from Flathub too.',
        'From the next kernel update on, the boot menu waits only 10 seconds after a shutdown at the login screen. The boot logo no longer slows the login screen on weak computers.',
        'A nearly full drive clears old downloads before reporting no room.',
        'Start menu: hold Ctrl and turn the wheel to change the size of icons. On Xfce this works on the desktop too.',
        'Computer lab: Veyon Master in Vietnamese, in one window, reopened only when a new computer joins the room.',
        'Computer lab: the pairing page has a new code each time. Both computers need this version to pair; rooms already paired stay as they are.',
      ]],
      ['1.7.0.3', 'Safer driver installs, and many small fixes', [
        'A driver that cannot be installed is now removed cleanly and no longer blocks other installs. Installing the NVIDIA driver no longer breaks other drivers either, such as VirtualBox’s or DisplayLink’s.',
        'A nearly full drive still gets the small fixes. If the drive is full or the update source is switched off, the Update Center says so, and a button turns the source back on.',
        'Xfce edition: Start search copes with Vietnamese typing, so "tẻm" still finds Terminal, and pressing Enter right after typing opens the app you meant. Showing a download in its folder opens Files. No more "connected" message each time you log in.',
        'Cinnamon edition: desktop icons stay put after you change the look. The taskbar keeps its shape when you scale the screen to 200% and back.',
        'Low screens such as 1280x800 and 1366x768: the power menu in Control Center fits, with nothing cut off at the bottom.',
        'Encrypted drives: the password prompt at startup now has a box, with a dot for each character.',
        'If you have an office suite, .csv files open in it and no longer in the text editor.',
        'New 1.7.0.3 ISOs: installing next to Windows is safer. The installer checks that Windows is fully shut down before it changes the drive, and if not, tells you what to do. If you erase the drive and turn on encryption, the installer now asks before it wipes anything, and Go Back leaves your files as they were. A computer installed over an older CaramOS without formatting now starts normally, no longer with the old kernel. The Wi-Fi page and recovery key page are now in Vietnamese when you install in Vietnamese.',
      ]],
      ['1.7.0.2', 'A new way to update, the same desktop', [
        'There is almost nothing new to see. Your desktop, Vietnamese typing and everything you changed yourself stay as they are.',
        'If you had CaramOS before 1.7.0, your computer now moves to the way of updating that new installs of 1.7.0 already use. It downloads what it needs and usually finishes at the next start. The login screen takes longer that one time: let it run and do not switch the computer off.',
        'Computers move in stages, not all on one day. Until yours has its turn it works as before, and there is nothing for you to do.',
        'A computer installed from 1.7.0 works this way already and only gets a few small fixes.',
        'When the drive is too full for an update, the Update Center says about how many MB to free. A drive that did fill up no longer costs you your desktop look or Vietnamese typing.',
        'Vietnamese typing no longer changes a password while it is shown, neither when you set a new one nor on the lock screen. That could leave people unable to log in.',
        'Does your password contain Vietnamese letters, such as "đương"? Change it before you lock the screen. Turn Vietnamese typing off, open a terminal, type passwd and press Enter. Turn typing on for the old password, then off again for the new one, which it asks for twice.',
        'Linux Mint has its own tool for moving to Mint 27. On CaramOS it would remove the Lotus input method and many other parts, so it is now locked.',
        'New 1.7.0.2 ISOs: you can tick “Encrypt my home folder” when you install. In earlier ISOs the installer stopped there and never finished.',
        'Also in the new ISOs: you can go back from the last question and still carry on. When you take out the USB stick at the end and press Enter, the computer no longer hangs there now and then.',
        'One fault is still in these ISOs: if you install over an older Linux without formatting its partition, the computer may start with the old kernel, run very slowly or stop at a black screen. Your files are safe. If you need this kind of installation, wait for the next ISOs or write to us and we will help you past it.',
      ]],
      ['1.7.0.1', 'Computers with VirtualBox update again, and more Start menus get a right click', [
        'VirtualBox, DisplayLink USB displays and certain Realtek USB Wi-Fi adapters: some computers with these recently got stuck, with every install failing, because the driver did not work with a new Linux kernel. They recover with their next system update, and the driver keeps working.',
        'Automatic updates no longer get other computers with these drivers stuck. They stay on the kernel they have until the driver is ready, and still get all other fixes. The Update Center names the driver it is waiting for.',
        'The Windows-style Start and the macOS-style Launchpad: a right click on an app offers Add to the desktop and Uninstall, as in the CaramOS menu.',
        'Xfce edition: after the Windows key, the first click in the CaramOS Start menu starts the app. A name typed without spaces is found. In a Vietnamese session nothing on the desktop is in English any more. The taskbar no longer goes missing now and then after you change its settings.',
        'Changing the look: Undo brings your own wallpaper back just as it was. The Windows key opens the Start menu right after a change. The classic CaramOS look can be set to Dark in CaramOS Looks. Icon names are easier to read on a pale wallpaper. On Cinnamon, changing the look no longer crashes the desktop now and then.',
        'What’s new in the Update Center gives every note a paragraph of its own.',
        'New 1.7.0.1 ISOs: in the installer, a password shown with the eye button stays exactly as you type it. The Vietnamese input method no longer turns it into accented letters.',
        'New installs from 1.7.0: with Automatic updates off, a new CaramOS version waits until you click Update. On the Cinnamon edition, LibreOffice’s icons are clear in light and dark mode, and taskbar icons are no longer cut off at 200%.',
      ]],
      ['1.7.0', 'Safer updates, and a handier Start menu', [
        'Your desktop looks the same after this update, apart from a few things in the Start menu that many of you asked for (see below). Every setting you changed is kept.',
        'The change is inside. The look, settings and defaults of CaramOS now come as ordinary Debian packages, not as more than a hundred update steps run one after another. New installs of 1.7.0 work this way. It makes each update easier to test, and the aim is that new and old computers are the same.',
        'If the power goes out during an update, the next check finishes the job. An update that fails is reported once and then waits for you, instead of trying again and again.',
        'The daily check also updates the programs CaramOS builds itself, such as the Fcitx 5 input method and Veyon, even with Automatic updates off.',
        'CaramOS counts the computers in use each day. The number now comes from the computer’s ID and a network card’s address, so a school lab cloned from one disk no longer counts as one computer. Neither is sent. To opt out, run `sudo caramos-ota --stats off`.',
        'In the CaramOS look, the Start menu has a power button beside the search box: Sleep, Restart, Shut down and Log out. A right click on an app there also offers Add to the desktop and Uninstall.',
        'Cinnamon edition: a click on a search result in the Start menu opens it at once. Before, clicks were often lost while the menu was still looking for files. Changing the look after you have opened the Calendar app no longer sends the desktop into fallback mode.',
        'Xfce edition: the Start menu opens more than twice as fast the first time after you log in, and it starts programs that ask for an administrator’s password, such as Software Sources. The taskbar still fits when you change the resolution or the screen. A click on a file it found opens it, even while it is still looking.',
        'New installs from the 1.7.0.1 ISO or later: on Cinnamon, the installer’s name field takes Vietnamese. In Vietnam, it picks Ho Chi Minh City and no longer Bangkok, in English too. Leaving the installer half way no longer ends in an error message. Copy path gives every file name whole, for several files too.',
      ]],
      ['1.6.0.1', 'Taskbar and Windows key fixes for the Xfce edition', [
        'Xfce edition: the apps in the middle of the taskbar stay bright and clickable after you press Start. They used to fade and stop working.',
        'Xfce edition: the Windows key opens the Start menu in new accounts. If yours has this problem, log out and back in once.',
        'Xfce edition: your wallpaper comes back when you try another look and return to CaramOS.',
        'Xfce edition: a hot corner chosen in CaramOS Looks keeps working after a restart.',
        'Cinnamon edition: open windows follow at once when you change corners or borders in CaramOS Looks.',
        'Cinnamon edition: the Start menu opens faster the first time after a change of look.',
        '4K screens at 200%: PrtSc screenshots match the screen, with no black area.',
        'The search box of the Super+V clipboard list is in Vietnamese on a Vietnamese desktop.',
      ]],
      ['1.6.0', 'CaramOS Looks (beta): choose how your desktop looks', [
        'CaramOS Looks comes with six desktops in light and dark: the new CaramOS, CaramOS classic, and Windows, macOS, Hyprland and Unity styles. Open it from the Start menu, pick one, then adjust the taskbar, icons or wallpaper.',
        'Computers already on CaramOS keep the look they have. The next login offers the new one once; skip it if you like. New installs start on the new CaramOS look.',
        'CaramOS Looks is in beta. If something is broken or feels wrong, click the question mark at the right end of the taskbar, then Send feedback.',
        'New installs get one Welcome window: check drivers, pick a look, then choose apps in the App Center.',
        'Control Center: the Wi-Fi and Bluetooth lists open smoothly.',
        'The Super+V clipboard menu follows the desktop’s light or dark.',
        'Lunar calendar: the first and the fifteenth of the month are orange everywhere.',
        'New icons for CaramOS’s own apps.',
        'Driver Check: buttons stay inside their card in a small window.',
      ]],
      ['1.5.4.12', 'The Xfce edition uses 31 MB less memory, right-click has New ▸ Folder as in the textbooks', [
        'Xfce edition: the Control Center (volume, network, battery, the clock\'s calendar) was rewritten and now runs inside the panel. A 2 GB computer uses about 31 MB less memory, and it looks and works as before. Takes effect from the next login.',
        'Xfce edition: right-clicking the desktop shows New, with Folder first and then the Word, Excel and PowerPoint templates, as the Tin học textbooks teach. Vietnamese sessions read "Mới ▸ Thư mục".',
        'Removing "Fcitx 5" from the Start menu no longer uninstalls the Vietnamese input method.',
        'The menu has one place to install apps, the App Center: Linux Mint\'s Software Manager is hidden from it.',
        'The busy cursor turns smoothly instead of stuttering.',
        'Cinnamon edition: the Control Center opens at once, without a stutter.',
        'On 22/12 the App Center moved to 1.4.3.1, and computers get it within a day. The new "Help others find" section shows the apps people need. Open one to suggest an app that works, or to write how you installed it. When someone answers a request of yours, the App Center tells you.',
      ]],
      ['1.5.4.11', 'The lunar calendar is back on Cinnamon, no more false errors in the Update Center', [
        'On the Cinnamon edition, a computer that updated Cinnamon in the same run as CaramOS (for example with Linux Mint\'s Update Manager) lost the lunar dates in the taskbar calendar, along with a few other CaramOS changes such as the dot under open apps. This version brings them back after you log in again.',
        'While another program is installing software, the Update Center waits for it to finish and then goes on checking, instead of reporting an error and offering to ask for help. After 2 minutes it says why and shows a Try again button.',
        'Cinnamon edition: with many apps open, the app group in the middle of the taskbar is no longer squeezed and its buttons no longer overlap, from the next login.',
        'On the login screen, the back button beside the session list has a dark background and is easier to see.',
        'The Feedback & Help message box keeps its rounded corners. Its report adds how Vietnamese typing is set up, so we can find typing problems faster.',
        'On 15/12 the App Center moved to 1.4.3, and computers get it within a day. It adds Waydroid, for Android apps and games in a window: search for "android" in the App Center, click Install, then click Waydroid in the menu. Double-click an APK file to install the app in Android. Waydroid has no Google Play, so games that need a Google account, games with anti-cheat and games made only for phone chips usually do not run. The computer needs 4 GB of RAM or more.',
      ]],
      ['1.5.4.10', 'The Xfce edition uses about 25 MB less memory', [
        'On the Xfce edition, the Start menu, the dock, the tray and the Control Center now run inside the panel instead of a process each. A 2 GB computer uses about 25 MB less memory at login, and everything works as before.',
        'If the panel hits an error and closes, it comes back by itself within seconds, with everything on it.',
        'Takes effect from the next login. The Cinnamon edition does not change.',
      ]],
      ['1.5.4.9', 'The computer installs Ubuntu, Firefox and kernel fixes by itself', [
        'Linux Mint\'s Update Manager used to hold back Ubuntu\'s fixes, so many computers had not received security fixes, a new Firefox or a new kernel. From this version CaramOS installs them once a day, while the computer is plugged in and the connection is not metered. The first time it installs the security fixes first, the rest over the next few days. It removes no apps and keeps your settings.',
        'The Update Center gets an Install system fixes automatically switch, on by default. Turned off, the computer stops installing them by itself. The Automatic updates switch still covers CaramOS versions only, as before.',
        'After a new kernel, the computer says to restart when convenient and shows a Restart button. It never restarts by itself. A computer with an older NVIDIA driver that has no build for the new kernel keeps the old kernel.',
        'Linux Mint\'s Update Manager no longer runs in the background or shows in the menu, which saves about 50 MB of memory.',
        'On 14 December the App Center moved to 1.4.1, which reaches every computer within a day. It no longer closes by itself when Startup apps or System parts opens. Apps that need Ubuntu packages, such as HeidiSQL, now install on computers whose package lists are old. Opening the LineInst.exe installer shows the App Center\'s LINE first. Cloned computers in a school lab no longer overwrite one another\'s app backups. The featured apps row leaves games out. While the computer installs system fixes by itself, the App Center waits for them to finish before it installs an app.',
        'Later on 14 December the App Center moved to 1.4.2. App pages show stars and reviews from the VNLF apps site; signed in with a VNLF account, you can write a review, reply or mark one Helpful from the App Center. An app found in several places (the developer, the Ubuntu archive, Flathub) lists them all on its page, the recommended one on top and preselected; an installed app can switch to another place. Open a downloaded .deb or AppImage file with the App Center (right-click, Open With) to see what the app is and what else it installs; when the App Center has the app itself, it offers that build first, which keeps itself up to date. An AppImage can run once without installing.',
      ]],
      ['1.5.4.8', 'App Center 1.4 adds 64 apps, a CaramOS folder in the Start menu', [
        'The App Center goes to 1.4; computers get it within a day. It adds 64 apps, most installed straight from their developers: AI assistants such as ChatGPT, Claude, Ollama and LM Studio; coding tools such as VS Code, Zed and Android Studio; work chat such as Slack, Signal and Mattermost; and Docker, Postman, DBeaver, Dropbox, TeamViewer and Ventoy. Every app says where it installs from. For a community build, the App Center says who packages it and asks before installing.',
        'When search finds nothing, press Ask for an app: the Vietnam Linux Family community looks for it, the App Center tells you when there is an answer, and an app that is now available installs at once. When an app will not install, will not open or shows wrong details, press Report this app. The App Center sends its install log with personal details removed, and shows you what it sends first.',
        'Sign in with your VNLF account in the App Center to back up your list of apps to the account: on a new computer, sign in and install them again. With Back up automatically on, the App Center saves the list each time you install or remove something.',
        'The App Center adds History (what was installed, removed or updated in the last 90 days, with Install again for an app removed by mistake), Cleanup to win back disk space, Startup apps and Running now. Typing what you need, such as "quản lý học sinh" (managing students) or "chat công ty" (work chat), finds apps too. The App Center now uses less than half the memory it did: about 62 MB when opened on a 4 GB computer.',
        'The Start menu gets a CaramOS folder with every app CaramOS makes: Update Center, App Center, Driver Check, Computer Lab, Feedback & Help, Print Queue… The apps stay in their old groups too.',
        'The Update Center has a new look. The Update Center, Driver Check and the App Center have icons of their own. On a large screen, the Update Center, Driver Check, CaramOS Business and Sign PDF use most of the width when maximized instead of a narrow middle column. When an automatic update needs a restart, its done page has a Restart button. Driver Check\'s Restart button now works on the Xfce edition too.',
        'Computers without a graphics driver (the CPU draws the screen, as in a virtual machine) run lighter: the Cinnamon edition turns animations off once for each account, and you can turn them back on in Settings; GTK 4 apps draw the lighter way. On computers with 8 GB of memory or less, each window of CaramOS\'s own apps uses about 50 MB less. System Monitor\'s graphs take about half the CPU they took.',
        'Computer Lab goes to Veyon 4.11.7, with three serious security fixes. Collected files go to the teacher\'s Veyon folder, one folder per collection. Only computers with Veyon from Computer Lab update; the room and the pairing stay as they are.',
        'CaramOS Business and CaramOS Digital Signatures (where installed) get the new look too. On the Xfce edition, Sign PDF and Check PDF signatures now show their own icon in the taskbar.',
        'Animations and the way GTK 4 apps draw change from the next login.',
      ]],
      ['1.5.4.7', 'Open and Save dialogs fit the screen on the Xfce edition', [
        'Xfce edition: on screens 768 or 800 pixels tall (many laptops and lab computers), the Open and Save dialogs of Firefox, Chrome and many other apps opened taller than the screen, with Save, Cancel and Open hidden under its edge. The dialogs now open at a size that fits, from the next login. Anyone who resized a dialog to a size that fits keeps that size.',
        'The Cinnamon edition is unchanged.',
      ]],
      ['1.5.4.6', 'Dark mode no longer freezes the desktop, dates read the Vietnamese way', [
        'On the Cinnamon edition, turning Dark mode on or off, or changing the theme or the icons, sometimes froze the whole screen for about 25 seconds. It now takes under a second, from the next login after the update.',
        'On touchscreens, a finger swipe in Firefox scrolls the page instead of selecting text.',
        'Dates read the Vietnamese way: the lock screen says "Thứ năm, 10 tháng 12" instead of "Thứ năm, Tháng 12 10", and the clock and calendar no longer capitalise "tháng" mid-sentence. On the Xfce edition with an English interface and Vietnamese dates, the clock writes dates the Vietnamese way too. The Files icon on the desktop is called "Tệp tin".',
        'The Open and Save dialogs of Chrome and of Flatpak apps used to show English (Name, Home, Cancel). The whole dialog is now in Vietnamese.',
        'On computers with several accounts, such as a computer lab or a family computer, the account names on the login screen now read on the light wallpaper. On the Xfce edition the lock screen too.',
        'Right-click menus no longer run words together ("hình nềnmàn hình chính", "Làm trốngThùng Rác"). The Lotus V no longer leaves the tray when the look changes right after login. Flameshot no longer shows its English greeting at every start. On the Xfce edition, the Start menu favourites no longer end up empty.',
        'On 10 December the App Center added LINE to Messaging and meetings. It is the Windows app run through Wine, not an official LINE release (App Center 1.3.0).',
        'Dates, the Open and Save dialogs and the names on the login screen change from the next login.',
      ]],
      ['1.5.4.5', 'OpenConnect VPNs from the Control Center', [
        'To join an OpenConnect (Cisco AnyConnect) VPN at work or school: install OpenConnect from the App Center, then open Control Center > VPN > "Open VPN settings". On the Cinnamon edition this button now opens "Network Connections": press +, pick Cisco AnyConnect or OpenConnect, press Create… and fill in the server address. Before, it opened the Network window, where OpenConnect said it could not load the VPN connection editor. The new button works from the next login.',
      ]],
      ['1.5.4.4', 'App Center 1.0, Print Queue, timed screenshots', [
        'On 7 December the App Center reached version 1.0; computers pick it up within a day. It now has four sections on the left: Suggestions, Find apps, Installed and Updates. Installed lists everything on the computer by plain names, in two tabs, Your apps and System. Each item has a page with where it came from, its version, disk space and memory, and Update, Reinstall and Remove; background services can be started, stopped and their logs read. Before removing, the App Center says what goes along and which services stop, and it will not remove what the computer needs to run. Updates updates one app or all of them right away and keeps a history. To give another computer the same apps, export the list to a file, open it there and click Install.',
        'The same day the App Center reached 1.1. Suggestions no longer selects anything for you: each group is a list of check boxes, folded to keep things short; click a group to open it and tick what you need. Office suites gain CHITUP Office, an office suite made in Vietnam that opens Word, Excel, PowerPoint and PDF files and works offline. CHITUP is free for personal use, activated on 1 computer; it is closed source.',
        'On 8 December the App Center reached 1.2. Find apps now searches on the computer: typing without accents works ("van phong" finds "văn phòng"), apps whose names match come first, and with Lotus it searches the word you are still typing, without waiting for a space. When it finds only a few apps, it also asks the apps site, which reads the long descriptions too: "teamviewer" finds RustDesk. Icons show sooner; an app being installed shows its percent in the sidebar and on its tile. On a Full HD screen the window opens larger and lists apps in up to three columns.',
        'A job sent to a printer that is off or not plugged in used to wait there, unseen. Now search the menu for "Print Queue" to see the jobs of every printer, and cancel them or send them to another printer. On the Cinnamon edition, a printer with the number of waiting jobs shows next to the clock while something waits; click it to open Print Queue.',
        'The Xfce edition takes screenshots of open menus too: press Ctrl+Print, then open the menu. The computer ticks once a second and after 5 seconds copies the whole screen to the clipboard. Both editions have "Screenshot in 5 Seconds" in the menu.',
        'Computer Lab moves to Veyon 4.11.6: no more Veyon keeping the computer busy after the network drops, and Demo shows the whole screen when the teacher’s display scaling is above 100%. Rooms and pairing stay.',
        'The App Center no longer ticks again the suggested apps you unticked. It has an Untick all button, and the link to more apps is at the top (App Center 0.7.3).',
      ]],
      ['1.5.4.3', 'WPS Office installs and removes on Vietnamese computers', [
        'On computers installed in Vietnamese, installing WPS Office from the App Center used to stop half-way. After that every other install or update failed, and WPS could not be removed either. App Center 0.7.2 fixes it, and this update finishes WPS on computers that were stuck.',
      ]],
      ['1.5.4.2', 'Computers still on CaramOS 1.0 update while in use', [
        'Computers still on CaramOS 1.0 could install a new version only while starting. When the network was not up yet, above all a Wi-Fi that connects only after login, they skipped it and stayed on their old version. From this version they update while you use them. The new taskbar, Vietnamese typing from the start and the App Center icon show from the next login.',
        'CaramOS Business employee computers show the new admin’s name after the admin role moves to another computer (CaramOS Business 0.4.1).',
        'When a computer knows of a new version it could not install, the daily count adds why, for example no network at start-up, so the team can fix it. Nothing else is sent. To turn the count off: run `sudo caramos-ota --stats off`.',
      ]],
      ['1.5.4.1', 'The daily count of computers also tells whether they are used in a school or a company', [
        'Once a day the computer still tells the CaramOS site that it is in use, with its version and edition. From this version it also says whether it is in a Computer Lab (a teacher’s or a student’s computer), in CaramOS Business (the admin or an employee), or neither.',
        'The computers of one lab, or of one company, send the same group number, so the count shows how many computers each place has. The number changes every day and names no school, company or computer. Nothing else is sent.',
        'To turn the count off: run `sudo caramos-ota --stats off`.',
      ]],
      ['1.5.4', 'CaramOS’s own apps update themselves, and monitor speakers no longer start at full volume', [
        'CaramOS Business, the digital signature tools and the Xfce taskbar plugin now update with CaramOS, like the App Center, without opening the Update Manager. Nothing is installed on a computer that does not have them.',
        'A computer with CaramOS Business gets version 0.4.0 in this update. The admin computer can hand its role to another computer over the network: open Backup, click Hand over to another machine, then type the code on the new computer. Employees’ computers follow the new one without pairing again. The app also has a new icon.',
        'Monitor speakers (on HDMI) and USB speakers play at the level the volume slider shows right after a start. Before, some computers played at full volume until the slider was moved once. This works from the first login after the update.',
        'A new install image (ISO 1.5.4) for both the Cinnamon and the Xfce editions. A computer already on CaramOS gets this release through the Update Center, with no need to reinstall.',
      ]],
      ['1.5.3.1', 'The Start Menu finds the right app, and the Xfce taskbar keeps its look', [
        'The Start Menu (Cinnamon edition) finds the right app faster: typing with or without Vietnamese accents gives the same results. English names and words people know from Windows, such as "task manager" or "printer", work too.',
        'Type the name of an app that is not installed, such as "zalo" or "chrome", or of a Windows program, such as "word" or "photoshop": the Start Menu shows Install from the App Center with an app that does the job.',
        'Xfce edition: some computers switched by themselves to Xfce’s own taskbar, a bar at the top and a small dock at the bottom. That no longer happens. On a computer that switched, open Settings and click Restore CaramOS Look: the taskbar and the Start menu go back to how a new install has them, and files, apps and the wallpaper stay.',
        'Some computers installed from CaramOS 1.0.11 or older waited at "Updating CaramOS: 0 of 68 steps done" for almost an hour each time they started. At the first start after this update they finish within minutes and the login screen comes as usual.',
        'A new install image (ISO 1.5.3.1). The live USB starts faster on weak computers. The USB boot menu no longer shows a black box. The installer names CaramOS, and says clearly when the disk has no room to install next to Windows. New installs come with App Center 0.7.0.',
      ]],
      ['1.5.2.10', 'Computer Lab: Veyon Master finds students’ computers again when their IP address changes', [
        'When the router gives a student’s computer another IP address, for example after the router restarted or the computer was off for some days, the teacher’s computer finds it again within a few minutes. Before, Veyon Master showed that computer as unreachable, or another computer’s screen in its tile.',
        'This runs on the teacher’s computer; the students’ computers need nothing. After the update, close Veyon Master on the teacher’s computer and open it again once. No computer needs to be paired again.',
        'App Center 0.5.2 has two Veyon versions for Computer Lab, in the Programming, maths, science and lessons step: Veyon 4.11 (new) and Veyon 4.7 (old, as in CaramOS 1.4). A computer uses the one installed. Change only the teacher’s computer or the whole room; a teacher and students on different versions still work together.',
        'The App Center gets a touch of CaramOS colour: light green secondary buttons, a small orange mark before each section title.',
      ]],
      ['1.5.2.9', 'A new look for Driver Check, with a touch of CaramOS green and orange', [
        'Driver Check is rebuilt to match the App Center: this computer’s hardware is one tidy list, each line saying Works, Needs attention or Not working in colour, with what to do right above it.',
        'Driver Check has a new icon: a chip with the CaramOS starfruit at its heart.',
        'Driver Check, Feedback & Help and the Update Center get a touch of CaramOS colour: light green secondary buttons instead of grey ones, and a small orange mark before each section title.',
        'Close an open window and open it again to see the new look.',
      ]],
      ['1.5.2.8', 'Automatic updates no longer open the Update Center at login', [
        'With automatic updates on, the Update Center no longer opens at login just because an update waits. The computer installs it by itself once it has a network, is plugged in, or at the next start.',
        'An update that has waited more than three days gets a small notification with Update now, once a day at most.',
        'The Update Center still opens when you need to do something: the last automatic update failed, the disk is almost full, or three starts did not finish the update.',
        'The live USB and computers with a frozen system drive no longer open the Update Center by themselves.',
      ]],
      ['1.5.2.7', 'Computer Lab: Demo shows the main screen, power actions ask first, pairing works with the firewall on', [
        'On a teacher’s computer with a projector or a second monitor, Demo shares the main screen by default, so the students see it full screen. Before, Demo shared both screens side by side, and the students’ computers showed them only in the top half, with black below. To share another screen or all of them, click the small arrow under the Demo button and pick one.',
        'Power down, Reboot and Log off for the whole room ask first in Veyon Master, so one wrong click no longer turns computers off, including a teacher’s computer that is in the room too.',
        'A student’s computer finds the teacher’s even with the firewall on. If it still does not, the student’s computer can take the address shown on the teacher’s pairing page. The teacher’s pairing page opens the ports it needs when the firewall is on.',
        'Veyon updates only on the teacher’s computer; the students’ computers keep theirs. If Veyon Master is open, close it and open it again to use the new version.',
        'A computer with a new account starts faster the first time: the Lotus input method no longer makes the system reload all its services, which took about 13 seconds on a slow computer. Vietnamese typing works as before.',
      ]],
      ['1.5.2.6', 'Percentages beside the volume and brightness sliders, Chinese input in the App Center', [
        'The Control Center shows the percentage beside the volume, microphone and brightness sliders, including the brightness of each display, on both editions. The pop-up keeps its width. Xfce shows it right after the update, Cinnamon from the next login.',
        'Xfce edition: adding Xfce’s own Clock to the taskbar hides the clock with the lunar calendar, so there are not two clocks. Removing Clock brings the lunar clock back at once; before, it came back only at the next login.',
        'The Calculator app groups the digits of long numbers by thousands, in the computer’s number format: 1.234.567,5 on a Vietnamese computer. If you turned this off yourself, it stays off.',
        'App Center 0.5.1 offers Chinese input (Pinyin) in the Everyday tools step, not selected for you; it downloads about 37 MB. After installing, log out and back in, open Fcitx 5 Configuration (it is also in the right-click menu of the input method icon on the taskbar), untick “Only Show Current Language” to see Pinyin, then add it to the list. Ctrl+Shift+F switches between simplified and traditional characters.',
        'The Update Center now also has the notes of 1.5.2.1 and 1.5.2.2: a computer updating from 1.5.2 sees every note from 1.5.2.1 to 1.5.2.6.',
      ]],
      ['1.5.2.5', 'The Update Center says what each small update changes', [
        'The Update Center and the “See what’s new” page now show the title and notes of each small update the computer receives, such as 1.5.2.3, 1.5.2.4 or 1.5.2.5. Before, the Update Center showed no notes for these updates; some showed only a “Version information” line.',
        'A computer that skipped a few updates sees the notes of each one, one line per update.',
      ]],
      ['1.5.2.4', 'Digital signatures in the App Center: sign and check PDF files', [
        'The App Center has a new Digital signatures step with three apps, none selected for you: CaramOS Digital Signatures, VGCA_XeOnline and Ký số đa năng. The two apps by others show what to know before you install them.',
        'CaramOS Digital Signatures: right-click a PDF file to check its digital signatures, or sign it with a USB token. It brings an OpenSC with patches from the OpenSC project that read the Feitian ePass2003 tokens most Vietnamese providers issue. Signing has been tried with emulated tokens only, not yet with a real token.',
        'Details are on the Digital signatures page, linked at the bottom of every page.',
      ]],
      ['1.5.2.3', 'The computer checks for updates after each start', [
        'Besides the check at midnight, the computer checks for updates about 15 minutes after each start. Office and school computers that are off before midnight now get fixes on the day they are used, instead of at their next start.',
        'The new schedule applies from the first start after the update.',
      ]],
      ['1.5.2.2', 'The Xfce sound level looks right after an automatic update', [
        'Xfce edition: when the computer updated itself while you worked, the sound level showed in a tall box instead of the slim bar with the percentage, until the next login. It now looks right at once, without logging out.',
        'An update that changes the Control Center starts it again as soon as it is installed: the clock and the Control Center button on the taskbar go away for a few seconds, then come back.',
      ]],
      ['1.5.2.1', 'Older computers update themselves; Cinnamon no longer lists an Xfce update', [
        'Computers on CaramOS 1.3.3 or older (the 1.0.x releases and 1.3.0 to 1.3.3) almost never updated by themselves, because their older updates only install when nobody is logged in. They now install that update at the next start, before the login screen, with “Updating CaramOS” and the steps done on the start-up screen; it usually takes a few minutes.',
        'This happens only once on each older computer. After it, updates install in the background while you work, as on the newer versions.',
        'Cinnamon computers no longer list “Notifications at the bottom right”, which is only for the Xfce edition.',
      ]],
      ['1.5.2', 'One-button installs from the apps website, a steady Computer Lab, Zalo and Lark stay signed in', [
        'On apps.vietnamlinuxfamily.net, Install on CaramOS opens the App Center on that app, with no command to type. App Center 0.4.0 adds a Computer skills for children step (Tux Typing, KTouch, KolourPaint, Klickety and ad-free mouse practice websites), a Programming, maths, science and lessons step (eXeLearning, LeoCAD, Polypad) and a Video, music, photos and design step (VLC, Spotify, OBS, Kdenlive, GIMP, Inkscape), plus Obsidian, RustDesk, AnyDesk and OpenConnect for company VPNs.',
        'Computer Lab: students’ computers no longer lock, blank or sleep during the lesson; Veyon starts again when it stops, so Veyon Master no longer shows orange tiles. Lock and the full-screen Demo show on the students’ computers. A computer that left the lab no longer starts Veyon.',
        'Computers that log in by themselves, without a password: Zalo, Lark and browsers stay signed in, and no longer ask to “Choose password for new keyring” or for a keyring’s password. An older keyring with a password is moved to a folder of its own; nothing is deleted.',
        'The screen still goes dark after 15 minutes without use, but locks only after about half an hour: no password again after a coffee break.',
        'Automatic updates install while you use the computer too: what changes on your taskbar or desktop waits for your next login, so nothing moves on the screen while you work.',
        'Adding a Google or Microsoft account in Online Accounts no longer stops halfway in Firefox. Feedback & Help sends the computer’s details along (model, parts, drivers, printers, how it locks and sleeps), so the team can answer without asking again. Windows Data Transfer says when BitLocker locks a disk and how to turn it off. The lock and login screens use Be Vietnam Pro.',
        'Once a day the computer tells the CaramOS site that it is in use, with its version, its edition and an id that changes every day, so no computer can be traced; nothing else is sent. To turn it off, run `sudo caramos-ota --stats off`.',
      ]],
      ['1.5.1', 'More reliable updates; the Trash, Show desktop and PrtSc as on Windows', [
        'Opening the Update Center now asks the update server right away, with no password, before it says anything. When it cannot check, it says why (no network, a company network blocking it) instead of “up to date”. A failed daily check tries again an hour later. Computers stuck on an old version by a question during an update now update again.',
        'As on Windows, in both editions: click the right edge of the taskbar to show the desktop; PrtSc copies the whole screen to the clipboard, ready for Ctrl+V in Zalo or Word (Super+Shift+S still picks a part); the Trash is on the desktop. The Xfce edition also gets Super+D to show the desktop and Super+E to open Files.',
        'With Vietnamese typing on, passwords no longer show while you type them (Cinnamon edition). The names under desktop icons have a soft shadow and read well on light wallpapers. Tray icons change colour as soon as Dark mode is turned on or off, and keep their places.',
        'Cinnamon edition: the input method’s V shows as soon as you log in. The tray used to show an A until a text box was clicked, although Vietnamese typing was on, and clicking that A turned it off.',
        'Desktop shortcuts for folders in Google Drive, shared network folders and phones too.',
        'Xfce edition: copying files on the desktop and pasting them in Files works; Files’ Open in Terminal works; the Control Center button shows a plugged-in USB drive with Safely remove; event sounds can be turned on in Appearance.',
        'Type fastfetch in the Terminal to see the CaramOS logo with your computer’s details. New installs name the system partition CaramOS.',
        'CaramOS Business 0.3.1 (free): staff see the notice before the company’s settings apply; locking, messages and remote help reach staff computers within seconds; update results read in Vietnamese; cloned disks keep each user’s own desktop.',
      ]],
      ['1.5.0', 'Automatic updates, an easier move from Windows, lunar dates on the clock', [
        'Automatic updates are on by default: new CaramOS versions install while you work, and a notification says when they are done. To update by hand as before, turn off Automatic updates in the Update Center (needs an administrator password), or run `sudo caramos-ota --auto-update off`.',
        'Windows Data Transfer copies Desktop, Documents, Pictures, Downloads, Music, Videos, the files received in Zalo, Chrome, Edge and Cốc Cốc bookmarks, Outlook mail (.pst) and fonts from the Windows disk, the old computer’s disk or a shared folder on the network. Nothing on the Windows side is changed, and no file is overwritten.',
        'Old documents typed in .VnTime or VNI-Times: right-click the file and choose Convert to Unicode; the new file has “(Unicode)” in its name and the old one stays as it was. The Carlito font has the same width for every letter as Calibri, so Word and Excel files from Windows no longer reflow onto another page.',
        'Right-click ▸ New ▸ Vietnamese Official Documents: an official letter, a decision, a submission, a report, a notice, an invitation, minutes and an asset handover record, laid out as Decree 30/2020/ND-CP sets out. The Vietnamese Word template uses Times New Roman 13 pt; templates already in your Templates folder stay as they are.',
        'Lunar dates in the taskbar calendar, on both editions: click the clock, and every day shows its lunar day, the 1st and the 15th in red, with today’s lunar date at the top.',
        'Super+V opens the clipboard history, Super+L locks the screen, Ctrl+Alt+Delete opens the log out dialog, and pressing Super then typing searches. On the Xfce edition, Super key combinations no longer open the Start menu too.',
        'The Control Center has a Taskbar tile that puts your apps in the middle or on the left, a Do not disturb tile, and a brightness slider for external monitors with DDC/CI; scroll over its icon to change the volume, by 2, 5 or 10% a step. The Start menu and right-click menus have round corners.',
        'The Update Center and the App Center have a new look; the App Center has a “For your company” step with CaramOS Business (free) and Remmina. With 4 GB of RAM or less, or without a graphics driver, the App Center, Driver Check, Feedback & Help and Computer Lab each use 52–79 MB less RAM. Driver Check has a Save report button.',
      ]],
      ['1.4.0', 'An Xfce edition for 2 GB computers and school computer labs', [
        'A new, lighter Xfce edition for 2 GB computers and school labs: right after boot, Task Manager shows about 610 MB of RAM on a 2 GB computer. It keeps the three-island taskbar, the Control Center, the App Center, Driver Check and Vietnamese typing. Its interface is English by default, to match the Tin học textbooks; choosing Vietnamese at install gives Vietnamese.',
        'Files: right-click and choose New ▸ Folder (Mới ▸ Thư mục on the Cinnamon edition), as in Windows and the textbooks, with Word, Excel and PowerPoint templates. New installs show a folder tree in the left pane, like Windows Explorer.',
        'Computer Lab: installs and sets up Veyon or Epoptes, so the teacher can watch and control the students\' computers. The teacher\'s computer shows a 6-digit code; a student\'s computer finds it on the school network, and entering the code is all it takes.',
        'The App Center has an Education category: GCompris, Tux Paint, Klavaro, KTurtle, Thonny, Stellarium, TurboWarp (Scratch 3) and GeoGebra 6.',
        'Opening a Word, Excel or PowerPoint file without an office suite now offers ONLYOFFICE, WPS Office or LibreOffice from the App Center, instead of only showing the file\'s folder. .zip files open in the archive manager.',
        'The Control Center\'s sliders are longer, and their track shows in dark mode.',
      ]],
      ['1.3.11', 'A photo of Vietnam a day, an accent colour for the Control Center', [
        'A photo of Vietnam a day: open System Settings > Backgrounds, click the Việt Nam mỗi ngày folder and pick a photo. From then on, the wallpaper is a new photo of Vietnam\'s nature, landscapes and buildings every day (45 photos from Wikimedia Commons, with credits). Picking another wallpaper turns it off.',
        'The Control Center has an Accent colour tile: 8 presets, the theme\'s colour, or any colour you pick (Other colour…). A computer updated to 1.3.11 shows the tile from the next login.',
        'After a start that never reached the desktop (a black screen, a hang), the boot menu shows for 30 seconds at the next start, with Advanced options for the recovery mode.',
        'Files: the right-click menu now has Copy path to clipboard and Create a desktop shortcut, and picture thumbnails show on phones, network shares and Google Drive too.',
        'Install USB: the boot menu counts down 10 seconds, with larger text and Vietnamese key help (computers with Secure Boot keep the small default font). sudo apt update no longer prints the Lotus input method\'s i386 notice.',
      ]],
      ['1.3.10', 'The Update Center says why nothing was updated, fewer false alarms in Driver Check', [
        'Closing the password window during an update no longer ends on "Update failed": the Update Center says "Not updated yet" and offers Try again.',
        'Starting an update while the computer is already updating, or while another Update Center window is open, shows "Another update is running": wait for it to finish, then click Try again.',
        'A Canon printer plugged in over USB that the computer cannot talk to (a loose cable, a bad USB port, a hub) is reported as "The printer is not connected properly", with advice to try another port or cable, instead of offering a driver that then fails to install.',
        'Laptops with Intel GM45 (Mobile 4 Series) graphics no longer get a false "no driver" warning for their graphics card.',
      ]],
      ['1.3.9', 'Canon\'s own printer driver for the LBP6300dn and other CAPT printers, PrtSc takes screenshots', [
        'Driver Check installs Canon\'s own driver for the Canon CAPT printers captdriver cannot drive yet, such as the LBP6300dn, LBP3300, LBP5000, LBP6200 and LBP7200C. Over USB: plug it in, click Install Canon\'s driver, agree to Canon\'s terms, and about a minute later the printer is ready (22 models).',
        'Network printers (the 13 models with a network port): in Driver Check click Add printer…, pick the model and type its IP address.',
        'The driver comes straight from Canon\'s server and is checked before it is installed; CaramOS sets up the print queue, a print service that starts at boot, printing again after a replug, and keeps other computers on the network away from that service. Canon\'s terms allow it for personal, non-commercial use.',
        'Press PrtSc or Win+Shift+S to take a screenshot (both keys did nothing before): drag over an area, Ctrl+C to copy it into Zalo or Messenger, Ctrl+S to save it in the Pictures folder.',
      ]],
      ['1.3.8', 'Resize the Start Menu icons with Ctrl + mouse wheel', [
        'As on Windows: open the Start Menu, hold Ctrl and roll the mouse wheel over the apps. Up makes the icons grow, down makes them shrink, a little with every notch.',
        'Smaller icons fit more apps in a row (up to 7), bigger ones fewer. The default size looks as before.',
        'The Start Menu stays open on the category or search it shows, and keeps the size for next time.',
      ]],
      ['1.3.7', 'Canon LBP2900 printers install with one click', [
        'Plug the printer in and a "The printer has no driver" notification comes up. Click View details, then Install the printer driver, and the printer sets itself up. Before, the system gave Canon\'s CAPT printers an unsuitable PostScript driver: jobs were reported as printed while nothing came out.',
        'The driver is the open-source captdriver. According to captdriver, the LBP2900/LBP2900B and LBP3010/LBP3018/LBP3050 work, and the LBP3000, LBP3100 and LBP6000 are experimental. Other CAPT printers only work with Canon\'s driver.',
        'When a driver install fails, the error page has an Ask for help button, and the request carries the install log. On a computer with a printer, every help request carries a printer log, without serial numbers or document names.',
        'Unplugging a printer or a USB Wi-Fi adapter no longer shows "Hardware problem solved".',
      ]],
      ['1.3.6', 'The Update Center no longer freezes on a long update', [
        'The update that finishes an NVIDIA driver left half installed prints about 49,000 lines, and the Update Center window used to stop responding for more than 15 minutes. Those lines now show up in less than a second.',
        'The log always scrolls to its latest line, and the result page still has the whole log.',
        'The update to 1.3.6 still runs in the window of the version you have. On a computer with an NVIDIA driver left half installed, run sudo dpkg --configure -a before updating; if the window freezes, let it finish and do not turn the computer off.',
      ]],
      ['1.3.5', 'Installing the NVIDIA driver from Driver Check works again', [
        'Since 1.3.0, Driver Check stopped NVIDIA driver installs halfway, so after a restart the computer had no graphics driver and a 1024×768 screen. 1.3.5 fixes this.',
        'On a computer left like this, open a Terminal, run sudo dpkg --configure -a and restart. The update to 1.3.5 repairs it too.',
        'Driver Check checks the free disk space before installing, and says how much to free and where. The NVIDIA driver can bring a newer Linux kernel with it, and then the download is up to about 1 GB.',
      ]],
      ['1.3.4', 'The input method keeps your settings, a faster Start Menu, updates that get through', [
        'The Lotus settings you choose (Telex or VNI, the mode, spell checking, shortcuts) are no longer reset at every login, and every session starts typing Vietnamese (V); press Ctrl+Shift to switch to English.',
        'The Start Menu shows results while you type Vietnamese, and no longer freezes the computer while searching files, also on a hard disk or with Google Drive mounted in the home folder.',
        'The Update Center is no longer blocked by a broken software source another program added, or by a package left half installed, such as the faulty Lotus 3.5.6 or an NVIDIA 470 driver.',
        'Driver Check offers the NVIDIA 580 driver instead of 470, which does not work on Linux 6.14 and later, and says so when the graphics driver is turned off by nomodeset or a blacklist.',
        'App Center 0.2.3 installs apps while another package is half installed, waits for the CaramOS installer in the live session from USB, and resumes WPS Office downloads the server cuts off.',
      ]],
      ['1.3.3', 'Vietnamese typing works at every login', [
        'On some new installs of CaramOS 1.3, and in the live session from USB, the Lotus input method did not start, so typing gave letters without accents. It now starts at every login.',
        'On an affected computer, clicking Update now in the Update Center makes typing work right away, without logging in again.',
      ]],
      ['1.3.2', 'Zalo installs again, a tidy taskbar, error reports with logs', [
        'The new Zalo for Linux runs natively, without Wine, so it opens faster. App Center 0.2.2 installs it; the Update Center moves an installed Zalo to it, downloading in the background and trying again every day on a flaky connection.',
        'Taskbar icons fit their dock again after the Cinnamon 6.6.9 update; CaramOS now puts its changes back after every Cinnamon update.',
        'Driver Check no longer freezes old computers in the live session, and explains why speakers, microphone and cameras do not work yet on Intel Atom tablets such as the Lenovo Yoga Book.',
        'When the App Center or the Update Center fails, Ask for help sends a request with the error log; only the VNLF team sees the logs, and personal data is taken out before sending.',
        'The installer no longer stops right after opening or blocks installing other software in the live session.',
      ]],
      ['1.3.1', 'A Start Menu and Update Center in one language', [
        'In Vietnamese the Start Menu shows “Tất cả ứng dụng” and “Biểu tượng cảm xúc” instead of English words; the weather applet and the bundled extensions follow the system language too.',
        'Update Center: the size line of an update no longer mixes in English.',
        'App Center 0.2.1: Zalo for Linux is labelled “Community package”, since the community packages it, not Zalo.',
      ]],
      ['1.3.0', 'The first official release: App Center, Driver Check, Feedback & Help', [
        'App Center: at the first login pick an office suite, browsers, chat apps and everyday tools, and CaramOS installs them; remove an app right from its card.',
        'Driver Check: checks Wi-Fi, wired network, graphics, sound, Bluetooth, webcam, fingerprint reader and Canon LBP2900 printers; installs NVIDIA and Broadcom Wi-Fi drivers and Canon LBP2900 printers with one click; opens at the first login and in the live USB session, and speaks up when a printer that needs a driver is plugged in.',
        'Feedback & Help: a question mark on the taskbar to ask for help, report a bug or send feedback with pictures or videos to the VNLF community; follow requests and get notified of answers.',
        'The Update Center is redesigned in the VNLF colours, with Update now always at the bottom of the window.',
        'Lighter than stock Linux Mint 22.3: fewer background services and less RAM; earlyoom closes the hungriest app instead of letting the machine freeze; a 2.8 GB ISO.',
        'WPS Office, Chrome and Zalo are no longer preinstalled but picked in the App Center; CopyQ no longer starts at login; 14 unused icon colours (about 1.1 GB) are removed.',
      ]],
      ['1.0.20', 'Your language, a bilingual interface', [
        'Removed the forced LC_ALL=vi_VN in /etc/locale.conf: the language chosen in Settings > Languages applies, and English installs no longer get Vietnamese mixed in (#65).',
        'The Control Center, Update Center and Audit tool are translated with gettext; update titles and summaries follow the session language.',
        'Fixed the Lotus enable service that could hang the boot.',
      ]],
      ['1.0.19', 'A CaramOS GRUB menu', [
        'Replaced the blue-on-blue GRUB menu with a CaramOS theme, shown on dual-boot machines or when holding Shift/Esc at boot.',
        'A GRUB_THEME the user set is kept.',
      ]],
      ['1.0.18', 'Dark mode, power mode, and a new Zalo', ['Add a Dark mode tile to Control Center: switch the whole system to the Cinnamon-Delight-Dark theme in CaramOS colours; the default wallpaper follows between Sage Mist and Indigo Night.', 'Replace TLP with power-profiles-daemon and add a Power mode tile with Performance, Balanced, and Power saver.', 'Update Zalo to 26.10.10 from the VN-Linux-Family/zalo-for-linux repository; installed systems get the new Zalo through OTA with user data kept.', 'Return system files in /etc and /usr that were owned by a user account to root, and stop System Reports from offering a wrong Linux Mint upgrade.']],
      ['1.0.16', 'Taskbar pins and desktop cleanup', ['Pin Zalo and Software Manager to the Cinnamon taskbar when installed.', 'Keep WPS Office pinned to the taskbar.', 'Remove stock WPS Office, Zalo, and Software Manager shortcuts from the desktop while preserving user-modified files.']],
      ['1.0.15', 'New CaramOS wallpapers', ['Install five 2048×1152 CaramOS wallpapers.', 'Force Sage Mist as the wallpaper for every desktop user and the login screen through the stable default.png path.', 'Replace the Linux Mint collection in Cinnamon Backgrounds with the CaramOS collection.']],
      ['1.0.14', 'Three-dock taskbar for CaramOS', ['Split the bottom Cinnamon taskbar into evenly spaced left, center, and right docks.', 'Place the CaramOS Start Menu on the left, pinned/running apps in the center, and status applets on the right.', 'Show a small dot below running application icons.']],
      ['1.0.13', 'Add CaramOS Control Center', ['Add the caramos-control-center@caramos applet to the Cinnamon panel.', 'Enable Control Center for desktop users with an active session.', 'Remove stock network, sound, and power applets replaced by Control Center while preserving every other applet and its existing position.']],
      ['1.0.12', 'Login password prompt fix', ['Removed system service enablement from the desktop user autostart helper to avoid systemd/polkit prompts at login.', 'Moved fcitx5-lotus-server@USER.service enablement into a root oneshot service.', 'Kept Fcitx5 Lotus, Telex, and Preedit configuration in the user-level login helper.']],
      ['1.0.11', 'OTA fix for custom usernames', ['Published a new OTA target so systems already on 1.0.10 can receive the fix.', 'Updated earlier migrations to discover real desktop users instead of hardcoding caram or mint.', 'Used each user’s real home directory when applying Cinnamon, Desktop launcher, Fcitx5, and panel icon-size settings.']],
      ['1.0.10', 'Cinnamon panel icon size update', ['Applied the panel icon size update from PR #62.', 'Set right-side Cinnamon panel icons to 18px in dconf defaults.', 'Aligned caramos-theme-apply and preserved user-customized panel icon sizes during migration.']],
      ['1.0.9', 'Stable Vietnamese input defaults', ['Added stable Fcitx5 Lotus defaults for Vietnamese input.', 'Kept English and Lotus in the Fcitx menu with Ctrl+Shift switching.', 'Routed Cinnamon Start menu search through Fcitx and restarted Fcitx after applying defaults.']],
      ['1.0.8', 'Software Manager pinning', ['Applied the Software Manager pinning update from PR #54.', 'Pinned Software Manager to Cinnamon grouped-window-list defaults.', 'Added a Software Manager launcher to the default and live user Desktop.']],
      ['1.0.7', 'Cinnamon panel layout update', ['Applied the panel layout update from PR #53.', 'Added systray, network, and sound applets to right panel defaults.', 'Removed weather/cornerbar defaults and added a searchable launcher for CaramOS Update Center.']],
      ['1.0.6', 'CaramOS installer slideshow', ['Added custom CaramOS Ubiquity slideshow assets from PR #52.', 'Added OTA migration to install slideshow files on existing systems.', 'Kept build dependency metadata compatible with Launchpad builders.']],
      ['1.0.5.2', 'Migration chain through 1.0.5', ['Released the OTA migration chain through CaramOS 1.0.5.', 'Added migrations for MintWelcome branding, default ZRAM, MintReport branding, and codename metadata.', 'Aggregated multi-step release notes, updated notifier size, and fixed codename compatibility for add-apt-repository.']],
      ['1.0.2', 'Initial OTA updater package', ['Introduced the first CaramOS OTA updater package.', 'Added CLI commands for check, upgrade, status, repair, rollback, and dry-run.', 'Included daily systemd checks, GTK3 Vietnamese notifier, pkexec/polkit, transaction state, best-effort rollback, and logrotate.']],
    ],
    downloadTitle: `Download CaramOS ${VERSION}`,
    downloadLead:
      'The Cinnamon edition (2.9 GB) is for computers with 4 GB of RAM or more. The lighter Xfce edition (2.9 GB) is for 2 GB computers and school labs. The buttons download from CaramOS’s server on Cloudflare; if that fails, use the SourceForge mirror. After downloading, check the SHA256, write the ISO to a USB stick and try it, so Driver Check can tell whether the computer suits CaramOS. Then click the Install CaramOS icon on the Desktop.',
    downloadButton: 'Cinnamon edition (2.9 GB)',
    downloadXfceButton: 'Xfce edition for 2 GB (2.9 GB)',
    checksumsXfce: 'Xfce SHA256',
    requirements: ['64-bit computer, UEFI or BIOS', '2 GB of RAM (Xfce edition), 4 GB recommended', '20 GB of free disk space', 'A USB stick of 4 GB or more'],
    supportTitle: 'Help more people find CaramOS',
    supportLead:
      'Clap for CaramOS on Unikorn so more people in Vietnam hear about it.',
    supportAction: 'Clap for CaramOS',
    supportMeta: 'Every clap and ranking badge helps CaramOS stand out in the Vietnamese open-source community.',
    footer: 'CaramOS is part of the Vietnam Linux Family ecosystem.',
    ecosystem: [
      ['website', 'Website', 'Official VNLF homepage, technical articles, and project resources.', 'vietnamlinuxfamily.net', 'Official', links.vnlf],
      ['telegram', 'Telegram', 'Announcements and quick chat with the community.', 't.me/vietnamlinuxfamily', 'Community', links.telegram],
      ['discord', 'Discord', 'Technical questions and project work, in separate channels.', 'discord.gg/gVAJDUMC2n', 'Community', links.discord],
      ['facebook', 'Facebook', 'A group for questions, tips and community news.', 'facebook.com/groups/vietnamlinuxcommunity', 'Community', links.facebook],
      ['apps', 'VNLF app directory', 'A Linux app directory with reviews; Find apps in the App Center searches it.', 'apps.vietnamlinuxfamily.net', 'Apps', links.apps],
      ['mirror', 'Mirror', 'The repository behind the mirror servers that distribute VNLF’s files.', 'GitHub: mirror', 'Infra', links.mirror],
    ],
    openSource: [
      ['License', 'The source code is under the GNU General Public License v3.0.'],
      ['Contribution guide', 'CONTRIBUTING.md describes the architecture, how the ISO is built, branch conventions and how to send changes.'],
      ['Code of conduct', 'CODE_OF_CONDUCT.md is based on Contributor Covenant 2.1.'],
      ['Issue tracking', 'GitHub Issues and Feedback & Help on CaramOS track bugs and feature requests.'],
      ['Release workflow', 'GitHub Actions builds the ISO from release tags, uploads it to Cloudflare R2 (the main download) and SourceForge (the mirror), and publishes SHA256SUMS.'],
      ['Build process', 'The unpack, customize and repack stages are separate scripts, so each one can be checked and fixed on its own.'],
    ],
  },
};



export const SITE = 'https://caramos.vietnamlinuxfamily.net';
// The day VERSION is released: the JSON-LD's datePublished, llms.txt and the hero's last fact.
export const RELEASE_DATE = '2026-12-27';
const [releaseYear, releaseMonth, releaseDay] = RELEASE_DATE.split('-').map(Number);
const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
  'November', 'December'];
export const releasedVi = `${releaseDay}/${releaseMonth}/${releaseYear}`;
export const releasedEn = `${releaseDay} ${monthsEn[releaseMonth - 1]} ${releaseYear}`;
export const photos = '/assets/photos';

// The photo shown for "Việt Nam mỗi ngày": one of the 45 daily wallpapers (public/wallpapers/photos.json).
export const dailyPhoto = {
  src: `${photos}/ruong-bac-thang-ha-giang-1440w.webp`,
  srcSmall: `${photos}/ruong-bac-thang-ha-giang-760w.webp`,
  width: 1440,
  height: 600,
  author: 'minhphuc_99kdd',
  license: 'Public domain',
  source: 'https://commons.wikimedia.org/wiki/File:Rice_terraces_in_Ha_Giang,_Vietnam_-_2012_-_121_(10062070653).jpg',
};

// What Lotus does while someone types Telex: [key, text on screen after that key].
const telexVi = [['n', 'n'], ['g', 'ng'], ['u', 'ngu'], ['o', 'nguo'], ['w', 'ngươ'], ['i', 'ngươi'], ['f', 'người'], [' ', 'người '],
  ['V', 'người V'], ['i', 'người Vi'], ['e', 'người Vie'], ['e', 'người Viê'], ['t', 'người Viêt'], ['j', 'người Việt']];
const telexEn = [['t', 't'], ['i', 'ti'], ['e', 'tie'], ['e', 'tiê'], ['s', 'tiế'], ['n', 'tiến'], ['g', 'tiếng'], [' ', 'tiếng '],
  ['V', 'tiếng V'], ['i', 'tiếng Vi'], ['e', 'tiếng Vie'], ['e', 'tiếng Viê'], ['t', 'tiếng Viêt'], ['j', 'tiếng Việt']];

Object.assign(copy.vi, {
  seo: {
    title: `Linux cho người Việt: CaramOS ${VERSION}, hệ điều hành miễn phí`,
    description: 'CaramOS là Linux cho người Việt, miễn phí và dựa trên Linux Mint. Cài xong là gõ tiếng Việt được, Zalo cài bằng một nút. Bản Xfce chạy cả trên máy cũ 2 GB RAM.',
    // The link preview (scripts/prerender.mjs ogImage) of every page.
    ogAlt: 'Ảnh giới thiệu CaramOS 1.7, Linux cho người Việt: màn hình CaramOS mới, bên dưới là kiểu Windows, macOS và Hyprland trong CaramOS Looks.',
  },
  skip: 'Bỏ qua, tới nội dung chính',
  // Anchors (#…) are sections of the home page; paths are pages of their own.
  // The header menu: a group is [label, [[text, target], …]] and opens as a list; a plain item is [text, target].
  menu: [
    ['CaramOS có gì', [['CaramOS Looks', '/caramos-looks/'], ['App Center', '/app-center/'], ['Góp ý & hỗ trợ', '/gop-y-ho-tro/'], ['Kiểm tra driver', '/kiem-tra-driver/'], ['Gõ tiếng Việt', '/go-tieng-viet/'], ['Máy in', '/may-in/'], ['Cập nhật tự động', '/cap-nhat/'], ['Chữ ký số', '/chu-ky-so/'], ['Tất cả tính năng', '/tinh-nang/'], ['Có gì mới', '/co-gi-moi/']]],
    ['Giáo dục, doanh nghiệp', [['Giáo dục', '/giao-duc/'], ['Doanh nghiệp', '/doanh-nghiep/']]],
    ['Hỗ trợ', [['Nâng cấp bản cũ ↓', '#hoi-5'], ['Hỏi đáp', '/hoi-dap/'], ['Cộng đồng', '/cong-dong/'], ['Liên hệ', '/lien-he/'], ['Ủng hộ', '/support/']]],
    ['Tin tức', '/tin-tuc/'],
  ],
  navLabel: 'Mục chính',
  menuLabel: 'Menu',
  menuDownload: 'Tải về',
  heroDonate: 'Donate cho CaramOS',
  heroSource: 'Mã nguồn trên GitHub',
  githubLabel: 'Mã nguồn CaramOS trên GitHub',
  githubStars: (n) => `${n} sao trên GitHub`,
  projectRepoLink: 'Mở CaramOS trên GitHub',
  // The partners band under the Unikorn band: each partner's logo in one colour, linked to its site.
  partners: {
    title: 'Đối tác đồng hành',
    lead: 'Phần mềm của người Việt chạy trên CaramOS.',
    items: [
      ['CHITUP Office', 'https://chitup.com/', '/assets/partners/chitup-office-mono.svg', 6564, 1228],
      ['skyPC', 'https://theskypc.com/vi', '/assets/partners/skypc-mono.png', 804, 238],
    ],
    join: ['Trở thành đối tác', '/lien-he/'],
  },
  backing: {
    donateLine: 'Muốn góp tiền duy trì dự án, bạn donate qua MoMo (nhận chuyển khoản từ mọi ngân hàng Việt Nam), PayPal, Ko-fi, Buy Me a Coffee hoặc USDT.',
    badges: ['CaramOS trên Unikorn.vn', 'Xếp hạng ngày của CaramOS trên Unikorn', 'Xếp hạng tuần của CaramOS trên Unikorn', 'Xếp hạng tháng của CaramOS trên Unikorn'],
  },
  otherLanguage: ['English', '/en/', 'en', 'EN'],
  heroLine: 'Linux cho',
  heroTyped: 'người Việt',
  telex: telexVi,
  telexNote: 'Bộ gõ Lotus bật sẵn kiểu Telex. Cài xong là gõ được tiếng Việt.',
  heroIntro: 'CaramOS là hệ điều hành miễn phí dựa trên Linux Mint, làm cho máy tính ở nhà, ở văn phòng và trong phòng máy trường học. Bật máy lên là có tiếng Việt và bộ gõ. Zalo, Chrome, bộ văn phòng hay driver đều cài bằng một nút bấm. Bản CaramOS mới thì máy tự cài.',
  heroUpgrade: `Đang dùng CaramOS? Nâng cấp lên ${VERSION} không cần cài lại`,
  heroShotAlt: 'Lần đăng nhập đầu tiên trên CaramOS: cửa sổ Chọn ứng dụng cho máy với ONLYOFFICE, WPS Office, LibreOffice, Chrome và Cốc Cốc; bấm Cài 5 ứng dụng là CaramOS tự cài',
  heroFacts: [['Miễn phí, mã nguồn mở', 'giấy phép GPL-3.0, mã nguồn trên GitHub'], ['Dựa trên Linux Mint 22.3', 'Ubuntu 24.04 LTS, cập nhật bảo mật đến 2029'], [`Bản ${VERSION}`, `phát hành ngày ${releasedVi}`]],
  editions: {
    title: 'Máy bạn hợp bản nào?',
    lead: 'Máy từ 4 GB RAM dùng bản Cinnamon, bản chính, giao diện tiếng Việt. Máy cũ 2 GB và phòng máy ở trường dùng bản Xfce, nhẹ hơn khoảng 170 MB RAM. Bản nào cũng có bộ gõ tiếng Việt, App Center, Kiểm tra driver và Trung tâm cập nhật.',
    cinnamon: { name: 'Bản Cinnamon', note: 'Bản chính', image: [`${shots}/cinnamon-desktop-140.webp`, 'CaramOS Cinnamon với hình nền Việt Nam mỗi ngày và Control Center mở ở góc phải'] },
    xfce: { name: 'Bản Xfce', note: 'Nhẹ hơn, cho máy 2 GB', image: [`${shots}/xfce-desktop-150.webp`, 'CaramOS Xfce với Control Center mở ở góc phải thanh tác vụ'] },
    rows: [
      ['Dành cho', 'Máy từ 4 GB RAM', 'Máy 2 GB RAM, máy cũ, phòng máy ở trường'],
      ['RAM khi vừa bật máy*', 'Khoảng 780 MB', 'Khoảng 610 MB'],
      ['Giao diện', 'Tiếng Việt', 'Tiếng Anh, đúng chữ trong sách Tin học (New, Folder, Copy, Paste…). Chọn tiếng Việt lúc cài thì có giao diện tiếng Việt. Bộ gõ tiếng Việt chạy như bình thường.'],
      ['Dung lượng ISO', '2,9 GB', '2,9 GB'],
    ],
    download: ['Tải bản Cinnamon', 'Tải bản Xfce'],
    checksum: 'Mã SHA256',
    mirror: 'Link dự phòng',
    footnote: '* Số Task Manager báo khi vừa bật máy, đo cùng cách trên cùng một máy 2 GB. Muốn đổi một máy đang chạy bản Cinnamon sang Xfce thì cài mới từ ISO Xfce.',
  },
  // The home page's section for schools and companies, each with a link to its own page.
  orgs: {
    title: 'Bạn lo cả phòng\u00a0máy hay cả văn\u00a0phòng?',
    lead: 'Trường học có công cụ Phòng máy để quản lý lớp học, và bản Xfce chạy trên máy 2 GB. Công ty có CaramOS Doanh nghiệp để quản lý máy nhân viên từ một máy. Cả hai đều miễn phí.',
    education: {
      tab: 'Trường học',
      title: 'Phòng máy Tin học ở trường',
      who: 'Cho giáo viên Tin học và người lo phòng máy, kể cả phòng toàn máy cũ RAM 2 GB.',
      points: [
        'Giáo viên xem màn hình, khóa máy và điều khiển máy học sinh. Học sinh vào lớp bằng mã 6 số.',
        'Bản Xfce chạy trên máy 2 GB RAM, dùng khoảng 610 MB khi vừa bật.',
        'Giao diện tiếng Anh đúng chữ trong sách Tin học, chuột phải có New ▸ Folder.',
        'App Center có 17 phần mềm học tập, như GCompris, Scratch 3, Thonny và GeoGebra, cài bằng một nút.',
      ],
      link: 'Xem trang CaramOS cho giáo dục',
      image: [`${shots}/lab-veyon-140.webp`, 'Veyon Master trên máy giáo viên thấy màn hình của máy học sinh', 1072, 670],
      overlay: [`${shots}/lab-code-140.webp`, 'Mã ghép nối 6 số trên máy giáo viên', 620, 433],
    },
    business: {
      tab: 'Doanh nghiệp',
      title: 'Máy tính văn phòng ở công ty',
      who: 'Cho công ty muốn quản lý máy nhân viên chạy CaramOS từ một máy, ngay trong mạng LAN của mình.',
      status: 'Miễn phí, cài từ App Center ở bước Dùng cho công ty.',
      points: [
        'Hình nền, trình duyệt, máy in, Wi-Fi và USB đặt cho cả công ty hoặc từng phòng ban.',
        'Máy tự kiểm kê; người quản trị xuất danh sách tài sản ra Excel.',
        'Nhân viên bấm Nhờ IT hỗ trợ; IT giúp từ xa khi nhân viên đồng ý.',
        'Công ty đặt luật cho máy nhưng không xem được màn hình, phím gõ hay lịch sử web của nhân viên.',
      ],
      link: 'Xem trang Linux cho doanh nghiệp',
      image: [`${shots}/business-overview-030.webp`, 'Trang Tổng quan của CaramOS Doanh nghiệp trên máy quản lý: máy nhân viên đang bật, máy chờ duyệt, nhân viên nhờ hỗ trợ'],
    },
  },
  daily: {
    title: 'Mỗi ngày một ảnh Việt Nam làm hình nền',
    text: 'Mở Cài đặt hệ thống > Hình nền, bấm thư mục Việt Nam mỗi ngày rồi chọn một ảnh. Từ đó, mỗi ngày hình nền là một ảnh mới về thiên nhiên, cảnh đẹp hay công trình của Việt Nam, lấy từ 45 ảnh trên Wikimedia Commons có ghi tác giả. Chọn hình nền khác là thôi đổi.',
    link: 'Xem cả 45 ảnh và tác giả',
    alt: 'Ruộng bậc thang mùa lúa chín ở Hà Giang',
    credit: (author, license) => `Ruộng bậc thang mùa lúa chín, Hà Giang. Ảnh: ${author}, ${license.toLowerCase() === 'public domain' ? 'thuộc phạm vi công cộng' : license}, Wikimedia Commons.`,
  },
  compare: {
    tab: 'So với Mint gốc',
    title: 'So với Linux Mint',
    lead: 'Bản Cinnamon của cả hai, đo trên cùng một máy ảo (4 nhân, 6 GB RAM), 5 phút sau khi khởi động.',
    head: ['', 'CaramOS', 'Linux Mint 22.3'],
    rows: [
      ['ISO cài đặt', '2,9 GB', '3,1 GB'],
      ['RAM khi máy rảnh', '865 MiB', '941 MiB'],
      ['Khi RAM cạn', 'Tự đóng ứng dụng tốn RAM nhất, máy không đơ', 'Đơ hơn 30 phút (ổ cứng chậm)'],
      ['Cập nhật bảo mật', 'Đến 2029, nền Ubuntu 24.04 LTS', 'Đến 2029, nền Ubuntu 24.04 LTS'],
    ],
  },
  extrasLead: '',
  faq: {
    title: 'Câu hỏi thường gặp về CaramOS',
    items: [
      ['CaramOS là gì?', 'CaramOS là hệ điều hành Linux miễn phí cho người Việt, do cộng đồng Vietnam Linux Family làm trên nền Linux Mint 22.3 và Ubuntu 24.04 LTS. Cài xong là có tiếng Việt, bộ gõ, App Center để cài ứng dụng và Kiểm tra driver.'],
      ['CaramOS có mất phí không?', 'Không. Tải, cài và cập nhật đều miễn phí, dùng ở nhà, ở trường hay ở công ty cũng vậy. Mã nguồn công khai trên GitHub theo giấy phép GPL-3.0.'],
      ['Máy yếu, máy cũ RAM 2 GB thì dùng bản nào?', 'Bản Xfce, dùng khoảng 610 MB RAM khi vừa bật, ít hơn bản Cinnamon khoảng 170 MB. Máy từ 4 GB RAM thì dùng bản Cinnamon.'],
      ['Máy cần cấu hình thế nào?', 'Máy 64-bit, UEFI hoặc BIOS. RAM từ 2 GB với bản Xfce, nên có 4 GB. Ổ đĩa trống từ 20 GB, và một USB từ 4 GB để cài.'],
      ['Linux có tiếng Việt và gõ tiếng Việt được không?', 'Có. CaramOS bật sẵn bộ gõ Lotus kiểu Telex, bấm Ctrl+Shift để chuyển giữa tiếng Việt và tiếng Anh. Bản Cinnamon có giao diện tiếng Việt, bản Xfce thì chọn tiếng Việt lúc cài.', ['Đổi sang VNI và các cách gõ khác', '/go-tieng-viet/']],
      ['Linux có cài được Zalo không?', 'Được. Mở App Center, bấm cài Zalo, rồi quét mã QR bằng Zalo trên điện thoại để đăng nhập. Bản này do cộng đồng đóng gói, không phải bản chính thức của Zalo.'],
      ['Từ Windows chuyển sang có mang theo dữ liệu được không?', 'Được. Mở Chuyển dữ liệu từ Windows trong menu Start để chép tài liệu, ảnh, tệp Zalo, dấu trang, thư Outlook và phông chữ. Máy Windows không bị thay đổi gì. Văn bản cũ gõ bằng phông TCVN3 hay VNI thì bấm chuột phải, chọn Chuyển mã sang Unicode.'],
      ['Có thử trước khi cài được không?', 'Được. Ghi ISO ra USB rồi khởi động máy từ USB. Chạy thử không đụng tới ổ cứng, và Kiểm tra driver cho biết máy có dùng được không.'],
      ['CaramOS có tự cập nhật không?', 'Có. Mỗi ngày máy tự kiểm tra, có bản mới thì cài trong lúc bạn làm việc rồi báo khi xong. Bản vá của Ubuntu cũng tự cài. Máy hoãn lại khi dùng mạng tính dung lượng, pin dưới 50% mà chưa cắm sạc, hoặc ổ đĩa sắp đầy. Muốn tự bấm thì tắt Tự động cập nhật trong Trung tâm cập nhật.', ['Xem trang Cập nhật tự động', '/cap-nhat/']],
      ['Đang dùng CaramOS bản cũ thì nâng cấp thế nào?', 'Mở Trung tâm cập nhật rồi bấm Cập nhật. Máy không phải cài lại, dữ liệu vẫn nguyên. Máy còn ở bản 1.0.1 thì chạy một lệnh để cài Trung tâm cập nhật trước.', ['Xem lệnh nâng cấp', '/#hoi-5']],
      ['Máy in Canon có in được không?', 'Được. Máy in laser Canon như LBP2900, LBP3300, LBP6300dn cắm vào là Kiểm tra driver nhận ra và cài driver bằng một nút. Máy in phun Canon PIXMA và máy in hãng khác thì thêm trong mục Máy in.', ['Xem các máy in được hỗ trợ', '/may-in/']],
      ['CaramOS thay được Windows không?', 'Được, nếu bạn chủ yếu dùng Zalo, lướt web, soạn văn bản, họp trực tuyến hay xem phim. Phần mềm chỉ có trên Windows như Photoshop, AutoCAD hay game có chống gian lận thì không chạy được.'],
      ['Windows 10 hết hỗ trợ thì chuyển sang CaramOS được không?', 'Được. Windows 10 hết hỗ trợ từ 14/10/2025, gói cập nhật mở rộng (ESU) cho máy cá nhân cũng chỉ tới 12/10/2027. CaramOS chạy được trên nhiều máy không lên nổi Windows 11, và có cập nhật bảo mật đến 2029.'],
      ['Linux có dùng được Word, Excel không?', 'Bạn mở và sửa được tệp Word, Excel, PowerPoint bằng ONLYOFFICE, CHITUP Office, WPS Office hoặc LibreOffice, cài từ App Center. Phông Carlito có cùng độ rộng chữ với Calibri nên tài liệu không xô dòng.'],
      ['Cài Linux có mất dữ liệu không?', 'Chạy thử từ USB thì không. Khi cài, nếu chọn xóa ổ đĩa thì mọi thứ trên ổ đó mất hết; trình cài đặt còn có những cách cài khác. Dù chọn cách nào, bạn cũng nên chép dữ liệu quan trọng ra USB hay ổ khác trước.'],
      ['CaramOS có dùng AI để làm không?', 'Có. Từ tháng 10/2026, Vietnam Linux Family dùng Claude của Anthropic để viết code, chạy thử trên máy ảo, soạn nháp bài viết và video. Người trong VNLF quyết định làm gì, xem lại và quyết định khi nào phát hành. Phần lớn commit làm cùng Claude có ghi rõ trên GitHub.'],
      // Added after the 16 above, so that no link (/#hoi-5, /hoi-dap/#…) moves; its id is in info-content.js.
      ['CaramOS có đếm số máy đang dùng không?', 'Có. Mỗi ngày một lần, máy báo cho trang CaramOS rằng máy đang được dùng. Máy gửi phiên bản CaramOS, bản Cinnamon hay Xfce, một mã số đổi theo từng ngày, và cho biết máy có thuộc Phòng máy hay CaramOS Doanh nghiệp không. Nếu có, máy gửi thêm vai trò của máy và một mã nhóm, mã này cũng đổi mỗi ngày. Khi có bản mới mà chưa cài được, máy gửi kèm lý do. Từ bản 1.7.0, mã số được tính từ mã máy (machine-id) và địa chỉ của một card mạng, để các máy cài từ cùng một bản sao ổ đĩa không bị đếm thành một máy. Máy không gửi hai thứ này đi, và chỉ nhìn mã số thì không lần ngược ra được. Muốn tắt, chạy lệnh `sudo caramos-ota --stats off`.'],
    ],
  },
  communityTitle: 'Làm cùng cộng đồng',
  communityTabs: ['Kênh cộng đồng', 'Mã nguồn'],
  communityLead: 'Bạn hỏi đáp, góp ý và báo lỗi ở các kênh của Vietnam Linux Family, hoặc bấm dấu ? ở góc phải thanh tác vụ. Mã nguồn công khai trên GitHub, ai cũng gửi đóng góp được.',
  projectTitle: 'Mã nguồn',
  contributorsCount: (n) => `${n} commit`,
  starsLabel: 'sao trên GitHub',
  forksLabel: 'fork',
  issuesLabel: 'issue đang mở',
  downloadAll: 'Tất cả tệp của bản phát hành',
  copyCommand: 'Chép lệnh',
  copiedCommand: 'Đã chép',
  footerNote: 'CaramOS, Linux cho người Việt, là dự án của Vietnam Linux Family. Mã nguồn theo giấy phép GPL-3.0.',
  // The footer (landing audit M17): two links under the note, then three groups. "↗" marks the external ones.
  footerLinks: [['GitHub ↗', links.repo], ['vietnamlinuxfamily.net ↗', links.vnlf]],
  footerGroups: [
    ['Sản phẩm', [['Tính năng', '/tinh-nang/'], ['Có gì mới', '/co-gi-moi/'], ['App Center', '/app-center/'], ['Gõ tiếng Việt', '/go-tieng-viet/'], ['Máy in', '/may-in/'], ['Chữ ký số', '/chu-ky-so/'], ['Hình nền Việt Nam', '/wallpapers/']]],
    ['Giáo dục, doanh nghiệp', [['Giáo dục', '/giao-duc/'], ['Doanh nghiệp', '/doanh-nghiep/']]],
    ['Cộng đồng', [['Tin tức', '/tin-tuc/'], ['Hỏi đáp', '/hoi-dap/'], ['Cộng đồng', '/cong-dong/'], ['Báo lỗi ↗', links.issues], ['Ủng hộ', '/support/'], ['Liên hệ', '/lien-he/']]],
  ],
  releaseScrollHint: 'Cuộn trong khung để xem các bản trước.',
});

Object.assign(copy.en, {
  seo: {
    title: `CaramOS ${VERSION}: a free Linux desktop that feels familiar`,
    description: 'A free Linux desktop based on Linux Mint. Windows, macOS and Hyprland looks, one-click apps, a driver check and background updates. Runs on 2 GB of RAM.',
    ogAlt: 'Banner for CaramOS 1.7: the new CaramOS desktop, with the Windows, macOS and Hyprland styles of CaramOS Looks below it, in Vietnamese.',
  },
  skip: 'Skip to the main content',
  menu: [
    ['What’s inside', [['CaramOS Looks', '/en/caramos-looks/'], ['App Center', '/en/app-center/'], ['Feedback & Help', '/en/feedback-help/'], ['Driver Check', '/en/driver-check/'], ['Printers', '/en/printers/'], ['Automatic updates', '/en/updates/'], ['Vietnamese typing', '/en/vietnamese-typing/'], ['All features', '/en/features/'], ['What’s new', '/en/whats-new/']]],
    ['Education, business', [['Education', '/en/education/'], ['Business', '/en/business/']]],
    ['Help', [['Upgrade an old version ↓', '#hoi-5'], ['FAQ', '/en/faq/'], ['Community', '/en/community/'], ['Contact', '/en/contact/'], ['Support us', '/support/']]],
    ['News', '/en/news/'],
  ],
  navLabel: 'Main',
  menuLabel: 'Menu',
  menuDownload: 'Download',
  heroDonate: 'Donate to CaramOS',
  heroSource: 'Source code on GitHub',
  githubLabel: 'CaramOS source code on GitHub',
  githubStars: (n) => `${n} stars on GitHub`,
  projectRepoLink: 'Open CaramOS on GitHub',
  partners: {
    title: 'Partners',
    lead: 'Companies that bring their software to CaramOS.',
    items: [
      ['CHITUP Office', 'https://chitup.com/', '/assets/partners/chitup-office-mono.svg', 6564, 1228],
      ['skyPC', 'https://theskypc.com/en', '/assets/partners/skypc-mono.png', 804, 238],
    ],
    join: ['Become a partner', '/en/contact/'],
  },
  backing: {
    donateLine: 'To help pay for the project, donate through MoMo (transfers from any Vietnamese bank), PayPal, Ko-fi, Buy Me a Coffee or USDT.',
    badges: ['CaramOS on Unikorn.vn', 'CaramOS in the Unikorn daily ranking', 'CaramOS in the Unikorn weekly ranking', 'CaramOS in the Unikorn monthly ranking'],
  },
  otherLanguage: ['Tiếng Việt', '/', 'vi', 'VI'],
  heroLine: 'Linux that speaks',
  heroTyped: 'tiếng Việt',
  telex: telexEn,
  telexNote: 'The Lotus input method types Telex by default, so Vietnamese works right after installing.',
  heroIntro: 'CaramOS is free Linux for Vietnamese users, based on Linux Mint and made for computers at home, at the office and in school labs. It starts up with Vietnamese and its input method ready. Zalo, Chrome, an office suite and drivers each install with one click, and new CaramOS versions install themselves.',
  heroUpgrade: `Already on CaramOS? Upgrade to ${VERSION} without reinstalling`,
  heroShotAlt: 'CaramOS at the first login: the App Center asks which office suite and browsers you want, then installs them',
  heroFacts: [['Free and open source', 'GPL-3.0, source code on GitHub'], ['Based on Linux Mint 22.3', 'Ubuntu 24.04 LTS, security updates until 2029'], [`Version ${VERSION}`, `released ${releasedEn}`]],
  editions: {
    title: 'Which edition suits your computer?',
    lead: 'Computers with 4 GB of RAM or more take Cinnamon, the main edition, with a Vietnamese interface. Older 2 GB computers and school labs take Xfce, which uses about 170 MB less RAM. Both have Vietnamese typing, the App Center, Driver Check and the Update Center.',
    cinnamon: { name: 'Cinnamon edition', note: 'The main edition', image: [`${shots}/cinnamon-desktop-140.webp`, 'CaramOS Cinnamon with a Việt Nam mỗi ngày wallpaper and the Control Center open'] },
    xfce: { name: 'Xfce edition', note: 'Lighter, for 2 GB computers', image: [`${shots}/xfce-desktop-150.webp`, 'CaramOS Xfce with the Control Center open at the right of the taskbar'] },
    rows: [
      ['For', 'Computers with 4 GB of RAM or more', '2 GB computers, older machines, school computer labs'],
      ['RAM right after boot*', 'About 780 MB', 'About 610 MB'],
      ['Interface', 'Vietnamese', 'English, with the same words as the Tin học textbooks (New, Folder, Copy, Paste…). Choosing Vietnamese at install gives a Vietnamese interface. Vietnamese typing works either way.'],
      ['ISO size', '2.9 GB', '2.9 GB'],
    ],
    download: ['Download Cinnamon', 'Download Xfce'],
    checksum: 'SHA256',
    mirror: 'Mirror',
    footnote: '* What Task Manager shows right after boot, measured the same way on the same 2 GB computer. To move a computer from Cinnamon to Xfce, install Xfce fresh from its ISO.',
  },
  orgs: {
    title: 'Do you look after a whole lab, or a whole office?',
    lead: 'School computer labs get the Computer Lab tool and an Xfce edition that runs on 2 GB computers. Companies get CaramOS Business to manage staff computers from one computer. Both are free.',
    education: {
      tab: 'Schools',
      title: 'School computer labs',
      who: 'For computing teachers and whoever runs the lab, even a lab full of old 2 GB computers.',
      points: [
        'The teacher watches, locks and controls the pupils\' computers. Pupils join with a 6-digit code.',
        'The Xfce edition runs on 2 GB of RAM, using about 610 MB right after boot.',
        'An English interface, and a file manager with a folder tree.',
        '17 learning apps in the App Center, such as GCompris, Scratch 3, Thonny and GeoGebra, one click to install.',
      ],
      link: 'See Linux for schools',
      image: [`${shots}/lab-veyon-140.webp`, 'Veyon Master on the teacher\'s computer showing a pupil\'s screen', 1072, 670],
      overlay: [`${shots}/lab-code-140.webp`, 'The 6-digit pairing code on the teacher\'s computer', 620, 433],
    },
    business: {
      tab: 'Businesses',
      title: 'Office computers at a company',
      who: 'For companies that want to manage staff computers running CaramOS from one computer, on their own network.',
      status: 'Free, installed from the App Center’s “For your company” step.',
      points: [
        'Wallpaper, browsers, printers, Wi-Fi and USB, set for the whole company or one department.',
        'Computers take their own inventory; the asset list exports to Excel.',
        'Staff click Ask IT for help, and IT helps remotely once they accept.',
        'The company sets rules for its computers but cannot see staff screens, keystrokes or browsing history.',
      ],
      link: 'See Linux for businesses',
      image: [`${shots}/business-overview-030.webp`, 'The Overview page of CaramOS Business on the admin computer, in Vietnamese: staff computers that are on, computers waiting for approval, employees asking for help'],
    },
  },
  daily: {
    title: 'A photo of Vietnam as your wallpaper, every day',
    text: 'Open System Settings > Backgrounds, click the Việt Nam mỗi ngày folder and pick a photo. From then on, the wallpaper is a new photo of Vietnam\'s nature, landscapes or landmarks every day, from 45 credited photos on Wikimedia Commons. Picking another wallpaper turns it off.',
    link: 'See all 45 photos and their authors',
    alt: 'Rice terraces at harvest time in Hà Giang',
    credit: (author, license) => `Rice terraces at harvest time, Hà Giang. Photo: ${author}, ${license.toLowerCase() === 'public domain' ? 'public domain' : license}, Wikimedia Commons.`,
  },
  compare: {
    tab: 'Compared with Mint',
    title: 'How is CaramOS different from Linux Mint?',
    lead: 'CaramOS is based on Linux Mint 22.3. We measured the Cinnamon edition of both on the same virtual machine (4 cores, 6 GB of RAM), RAM 5 minutes after boot.',
    head: ['', 'CaramOS', 'Linux Mint 22.3'],
    rows: [
      ['Installer ISO', '2.9 GB', '3.1 GB'],
      ['RAM when idle', '865 MiB', '941 MiB'],
      ['When RAM runs out', 'No freeze: earlyoom closes the hungriest app', 'Froze for over 30 minutes (slow disk)'],
      ['Security updates', 'Until 2029, on Ubuntu 24.04 LTS', 'Until 2029, on Ubuntu 24.04 LTS'],
    ],
  },
  extrasLead: '',
  faq: {
    title: 'Common questions about CaramOS',
    items: [
      ['What is CaramOS?', 'A free and open-source (GPL-3.0) Linux desktop, made in Vietnam by the Vietnam Linux Family community. It is based on Linux Mint 22.3 and Ubuntu 24.04 LTS, and adds its own desktop looks, an App Center that installs apps with one click, Driver Check and background updates.'],
      ['Does CaramOS cost anything?', 'No. CaramOS is free and open source under the GPL-3.0, at home, at school or at a company. Downloading, installing and updating cost nothing. The source code is public on GitHub.'],
      ['Which edition for a slow or old computer with 2 GB of RAM?', 'The Xfce edition. Right after boot, Task Manager shows about 610 MB of RAM on a 2 GB computer, about 170 MB less than the Cinnamon edition. Computers with 4 GB of RAM or more take Cinnamon. On an old computer, try CaramOS from a USB stick first, so Driver Check can tell you which drivers are missing.'],
      ['What does the computer need?', 'A 64-bit computer that boots with UEFI or BIOS. 2 GB of RAM for the Xfce edition, 4 GB recommended. 20 GB of free disk space, and a USB stick of 4 GB or more to install from.'],
      ['Is it in English?', 'Yes. Pick “CaramOS (English)” when the USB stick starts: the desktop, the installer and the CaramOS apps are in English. Other languages can be chosen in the installer; the desktop follows them where Linux Mint is translated, while CaramOS’s own apps are in English and Vietnamese. To type Vietnamese, press Ctrl+Shift to turn on the built-in input method.', ['Typing Vietnamese on Linux', '/en/vietnamese-typing/']],
      ['Which chat and meeting apps can I install?', 'Telegram, Discord, Signal, Slack, Zoom, Teams for Linux and more are in the App Center, one click each. Services without a Linux app usually work in the browser.'],
      ['Can I bring my files over from Windows?', 'Yes. Open the menu and look for Windows Data Transfer. It copies documents, pictures, browser bookmarks, Outlook mail and fonts from the Windows disk, the old computer’s disk or a shared folder on the network, and changes nothing on the Windows side.'],
      ['Can I try it before installing?', 'Yes. Write the ISO to a USB stick and start the computer from it; trying CaramOS does not touch the hard disk. Driver Check tells you whether the computer suits CaramOS. To install, click the Install CaramOS icon on the Desktop.'],
      ['Does CaramOS update itself?', 'Yes, since 1.5.0. The computer checks for a new CaramOS version every day, installs it while you work and tells you when it is done. It waits on a metered connection, on battery under 50% without the charger, when the disk is almost full, or while another program installs software. To update by hand, turn off Automatic updates in the Update Center (needs an administrator password). Since 1.5.4.9, Ubuntu and Linux Mint fixes install in the background too, with a switch of their own.'],
      ['How do I upgrade an older CaramOS?', 'Computers on CaramOS 1.0.2 or later have the Update Center. When a new version is out, click Update; nothing is reinstalled and your data stays. From 1.5.0 on, new versions install themselves. Computers still on 1.0.1 run the Update Center installer once; the command is in the upgrade question on the home page.', ['See the upgrade commands', '/en/#hoi-5']],
      ['Do Canon printers work?', 'Plug in a Canon CAPT laser printer such as the LBP2900, LBP3300 or LBP6300dn, and Driver Check recognizes it and installs the driver with one click. Canon PIXMA inkjets and other brands use the drivers already in CaramOS, added from Printers.', ['See the Printers on Linux page', '/en/printers/']],
      ['Can CaramOS replace Windows?', 'For everyday work, yes: the web, documents and spreadsheets, online meetings, music and films. The taskbar, the Start menu and shortcuts such as Super+L and PrtSc work as on Windows. Windows-only software, such as Photoshop, AutoCAD or games with anti-cheat, does not run on CaramOS.'],
      ['Windows 10 support has ended. Can I move to CaramOS?', 'Yes. Windows 10 support ended on 14 October 2025. Home computers keep getting security fixes only through Microsoft’s Extended Security Updates (ESU), which you have to enrol in and which end on 12 October 2027. Many older computers cannot move to Windows 11, which needs TPM 2.0 and a recent CPU. CaramOS is free, runs on 2 GB of RAM and gets security updates until 2029.'],
      ['Can Linux open Word and Excel files?', 'Yes. On CaramOS, Word, Excel and PowerPoint files open in ONLYOFFICE, LibreOffice or WPS Office, each installed from the App Center with one click. Opening a Word file before an office suite is installed offers to install one. The Carlito font matches Calibri letter for letter in width, so documents from Windows keep their layout.'],
      ['Does installing Linux erase my data?', 'Trying it from a USB stick does not, because the live session leaves the hard disk alone. When installing, choosing to erase the disk deletes everything on it; the installer also offers other ways to install. Whichever you choose, copy your important files to a USB stick or another disk first.'],
      ['Is AI used to make CaramOS?', 'Yes. CaramOS is made by the Vietnam Linux Family (VNLF) community. Since October 2026, VNLF has used Claude, an AI model made by Anthropic, for the work it is given: writing code, testing in virtual machines, and drafting release notes, posts and videos. People at VNLF decide what CaramOS does, review Claude’s work and decide when each version is released. Most commits written with Claude carry a Co-Authored-By: Claude line on GitHub, and the README has a section about it.'],
      // Added after the 16 above, so that no link moves; its id is in info-content.js.
      ['Does CaramOS count the computers that use it?', 'Yes. Once a day your computer tells the CaramOS site that it is in use. It sends its CaramOS version, its edition (Cinnamon or Xfce), a number that changes every day, and whether it belongs to a Computer Lab or to CaramOS Business. If it does, it adds its role there and a group number, which also changes daily. When a new version could not be installed, it says why. From CaramOS 1.7.0 on, the daily number is made from the machine ID and the address of a network card, so that computers cloned from one disk image are counted one by one. Neither of the two is sent, and neither can be worked out from the number alone. To turn this off, run `sudo caramos-ota --stats off`.'],
    ],
  },
  communityTitle: 'Built with the community',
  communityTabs: ['Channels', 'Source code'],
  communityLead: 'Ask questions, send feedback and report bugs on the Vietnam Linux Family channels, or click the ? at the right of the taskbar. The source code is public on GitHub, and anyone can contribute.',
  projectTitle: 'Source code',
  contributorsCount: (n) => `${n} commits`,
  starsLabel: 'stars on GitHub',
  forksLabel: 'forks',
  issuesLabel: 'open issues',
  downloadAll: 'All files of this release',
  copyCommand: 'Copy',
  copiedCommand: 'Copied',
  footerNote: 'CaramOS is a free Linux desktop made in Vietnam by Vietnam Linux Family, under the GPL-3.0 licence.',
  footerLinks: [['GitHub ↗', links.repo], ['vietnamlinuxfamily.net ↗', links.vnlf]],
  footerGroups: [
    ['Product', [['Features', '/en/features/'], ['What’s new', '/en/whats-new/'], ['App Center', '/en/app-center/'], ['Vietnamese typing', '/en/vietnamese-typing/'], ['Printers', '/en/printers/'], ['Digital signatures', '/en/digital-signatures/'], ['Vietnam wallpapers', '/wallpapers/']]],
    ['Education, business', [['Education', '/en/education/'], ['Business', '/en/business/']]],
    ['Community', [['News', '/en/news/'], ['FAQ', '/en/faq/'], ['Community', '/en/community/'], ['Report a bug ↗', links.issues], ['Support us', '/support/'], ['Contact', '/en/contact/']]],
  ],
  releaseScrollHint: 'Scroll inside the list for earlier releases.',
});

// What 1.6.0 and the 1.5 releases brought: the tabs of /co-gi-moi/ (#whats-new), some of them also on /tinh-nang/.
// The blocks are features, as in `features`; `more` lists the smaller changes ([title, text, optional link]).
// Vietnamese: the name of the thing and one line; everything else is in the release notes (releaseNotes) below the tabs.
Object.assign(copy.vi, {
  heroNew: 'Mới từ bản 1.5: máy tự cập nhật, chuyển dữ liệu từ Windows, âm lịch',
  whatsNew: {
    title: 'Thay đổi lớn',
    lead: `Bản mới nhất là ${VERSION}, phát hành ngày ${releasedVi}. Máy đang chạy CaramOS lên bản này không cần cài lại.`,
    blocks: [
      {
        id: 'looks', tab: 'CaramOS Looks',
        title: 'CaramOS Looks',
        lead: 'Mới trong bản 1.6.0, đang là bản beta. Chọn một trong sáu giao diện, cả màn hình đổi theo. Máy đang dùng giữ nguyên giao diện cũ cho tới khi bạn chọn.',
        media: { type: 'shot', main: shot('looks-chon-nhanh', 'CaramOS Looks, trang Chọn nhanh, liệt kê CaramOS, CaramOS cổ điển, kiểu Hyprland, macOS, Unity và Windows') },
        link: ['Xem trang CaramOS Looks →', '/caramos-looks/'],
      },
      {
        id: 'auto-update', tab: 'Tự cập nhật',
        title: 'Tự cập nhật',
        lead: 'Máy tự cài bản CaramOS mới trong lúc bạn làm việc, xong thì báo. Dữ liệu và ứng dụng vẫn nguyên.',
        media: { type: 'shot', main: shot('cap-nhat', 'Trung tâm cập nhật báo CaramOS đang ở bản mới nhất, 1.7.0, với công tắc Tự động cập nhật và Tự cài bản vá hệ thống') },
        link: ['Xem trang Cập nhật tự động →', '/cap-nhat/'],
      },
      {
        id: 'windows-transfer', tab: 'Chuyển từ Windows',
        title: 'Chuyển dữ liệu từ Windows',
        lead: 'Chép tài liệu, ảnh, tệp Zalo, dấu trang, thư Outlook và phông chữ sang máy CaramOS. Máy Windows không bị thay đổi gì.',
        points: [
          'Lấy từ ổ Windows trong máy, ổ cứng cắm qua USB hay thư mục chia sẻ trên mạng.',
          'Ổ đang khóa bằng BitLocker thì tắt BitLocker trong Windows trước.',
        ],
        media: { type: 'shot', main: shot('chuyen-tu-windows', 'Chuyển dữ liệu từ Windows: chọn Màn hình nền, Tài liệu, Ảnh, Tải về, Nhạc, Video để chép sang') },
      },
      {
        id: 'windows-documents', tab: 'Văn bản cũ',
        title: 'Văn bản cũ từ Windows',
        lead: 'Bấm chuột phải vào tệp gõ bằng phông .VnTime hay VNI-Times, chọn Chuyển mã sang Unicode. Tệp mới nằm ngay bên cạnh, tệp cũ giữ nguyên.',
        points: [
          'Phông Carlito có cùng độ rộng chữ với Calibri nên tài liệu không xô dòng.',
          'Cần đúng Times New Roman, Arial thì cài Microsoft Core Fonts trong App Center.',
        ],
        media: { type: 'shot', main: shot('chuyen-ma-unicode', 'Tệp “Công văn năm 2005 (Unicode).docx” vừa chuyển mã xong, nằm cạnh tệp cũ') },
      },
      {
        id: 'lunar', tab: 'Lịch âm',
        title: 'Lịch âm',
        lead: 'Bấm vào đồng hồ để xem ngày âm dưới mỗi ngày. Mùng một và ngày rằm có màu cam. Không cần mạng, đúng cả tháng nhuận.',
        media: { type: 'shot', main: shot('lich-am', 'Lịch mở từ đồng hồ trên thanh tác vụ, dưới mỗi ngày dương có ngày âm, mùng một và ngày rằm màu cam') },
      },
    ],
    moreTitle: 'Thay đổi khác',
    moreTab: 'Thay đổi khác',
    more: [
      ['Cửa sổ Chào mừng', 'Máy cài mới mở lên là xem driver, chọn giao diện, rồi chọn ứng dụng. Có từ bản 1.6.0.'],
      ['Super+V', 'Mở lại những gì đã sao chép, như Win+V trên Windows.'],
      ['Phím tắt quen thuộc', 'Super+L khóa máy, Ctrl+Alt+Delete mở hộp đăng xuất, PrtSc chụp màn hình.'],
      ['Độ sáng màn hình rời', 'Chỉnh ngay trong Control Center, với màn hình hỗ trợ DDC/CI.'],
      ['Cài ứng dụng từ trang web', 'Bấm Cài trên CaramOS ở apps.vietnamlinuxfamily.net, App Center mở đúng ứng dụng đó.'],
      ['CaramOS Doanh nghiệp', 'Quản lý máy của công ty từ một máy, miễn phí.', '/doanh-nghiep/'],
    ],
    moreLink: 'Xem trang Doanh nghiệp',
    allNotes: 'Xem thay đổi của từng bản',
  },
});

Object.assign(copy.en, {
  heroNew: 'New since 1.5: automatic updates, moving from Windows, lunar dates',
  whatsNew: {
    title: 'The big changes',
    lead: `The latest version is ${VERSION}, released on ${releasedEn}. Computers already on CaramOS get it without reinstalling.`,
    blocks: [
      {
        id: 'looks', tab: 'CaramOS Looks',
        title: 'CaramOS Looks',
        lead: 'New in 1.6.0, in beta. Pick one of six desktops and the whole screen follows. A computer you already use keeps its look until you choose another.',
        media: { type: 'shot', main: shot('en/looks-quick-pick', 'CaramOS Looks listing CaramOS, CaramOS classic and the Hyprland, macOS, Unity and Windows styles') },
        link: ['See the CaramOS Looks page →', '/en/caramos-looks/'],
      },
      {
        id: 'auto-update', tab: 'Automatic updates',
        title: 'Automatic updates',
        lead: 'New CaramOS versions install while you work, and a notice tells you when they are done. Your files and apps stay.',
        media: { type: 'shot', main: shot('en/updates', 'The Update Center: CaramOS is up to date, with automatic updates and system fixes switched on') },
        link: ['See the Automatic updates page →', '/en/updates/'],
      },
      {
        id: 'windows-transfer', tab: 'Moving from Windows',
        title: 'Moving from Windows',
        lead: 'Windows Data Transfer copies your documents, pictures, bookmarks, Outlook mail and fonts. Nothing changes on the Windows side.',
        points: [
          'Copy from the Windows disk in this computer, a disk plugged in over USB, or a shared folder on the network.',
          'If the disk is locked with BitLocker, turn BitLocker off in Windows first.',
        ],
        media: { type: 'shot', main: shot('en/windows-transfer', 'Windows Data Transfer: Desktop, Documents, Pictures, Downloads, Music and Videos ticked for copying (sample files)') },
      },
      {
        id: 'lunar', tab: 'Lunar calendar',
        title: 'Lunar calendar',
        lead: 'Click the clock to see the Vietnamese lunar date under each day, with the first and the full moon in orange. It works without the internet.',
        media: { type: 'shot', main: shot('en/calendar', 'The calendar open from the clock on the taskbar, with a lunar date under each day') },
      },
    ],
    moreTitle: 'Smaller changes',
    moreTab: 'Smaller changes',
    more: [
      ['Welcome window', 'A new install opens with your drivers, then the looks, then the apps. Since 1.6.0.'],
      ['Super+V', 'Brings back what you copied, like Win+V on Windows.'],
      ['Shortcuts you know', 'Super+L locks the screen, Ctrl+Alt+Delete opens the log out dialog, PrtSc takes a screenshot.'],
      ['External monitor brightness', 'Set it in the Control Center, on monitors with DDC/CI.'],
      ['Installs from the web', 'Click Install on CaramOS at apps.vietnamlinuxfamily.net and the App Center opens on that app.'],
      ['CaramOS Business', 'Manage a company’s computers from one of them, for free.', '/en/business/'],
    ],
    moreLink: 'See the Business page',
    allNotes: 'Changes in every release',
  },
});

// The Education and Business pages (/giao-duc/, /doanh-nghiep/, /en/education/, /en/business/). Their diagrams are
// in diagrams.js. Education states only what CaramOS has shipped (1.4.0, and automatic updates since 1.5.0); Business
// installs from the App Center; its contact form takes feedback and feature requests (owner, 2026-11-23).
Object.assign(copy.vi, {
  anchors: { map: 'so-do', start: 'bat-dau', faq: 'hoi-dap', contact: 'lien-he' },
  // Read before each arrow in the diagrams' outline (phones, screen readers): "→ Máy học sinh" is "tới Máy học sinh".
  diagramWords: { to: 'tới', both: 'hai chiều với' },
  // Both languages: a title that names the thing and one short line (owner, 22/12/2026). A block the text leaves out
  // (care, the overlay…) is not drawn: App.jsx, EducationPage. Checked on CaramOS 1.6.0 and App Center 1.4.4: the group
  // Giáo dục has 17 learning apps besides the two Veyon entries.
  education: {
    seo: {
      title: 'Linux cho trường học: phòng máy Tin học miễn phí | CaramOS',
      description: 'CaramOS là Linux cho giáo dục, miễn phí cho mọi máy, kể cả phần mềm quản lý phòng máy Veyon. Bản Xfce chạy trên máy 2 GB RAM, phần mềm học tập cài một nút.',
      ogAlt: 'Phòng máy CaramOS: máy giáo viên thấy màn hình học sinh và mã ghép nối 6 số',
    },
    hero: {
      title: 'CaramOS cho giáo dục',
      lead: 'Phòng máy Tin học miễn phí, chạy được cả trên máy cũ. Giáo viên xem và điều khiển máy học sinh ngay trên máy của mình.',
      download: 'Tải bản Xfce',
      downloadNote: '2,9 GB, cho máy 2 GB RAM',
      contact: 'Góp ý',
      image: shot('giao-duc', 'Veyon Master trên máy giáo viên: màn hình của sáu máy học sinh đang vẽ, soạn văn bản và viết Python'),
      facts: [
        ['Miễn phí cho mọi máy', 'mã nguồn mở, giấy phép GPL-3.0'],
        ['Chạy trên máy 2 GB RAM', 'bản Xfce dùng khoảng 610 MB khi vừa bật'],
        ['Cập nhật bảo mật đến 2029', 'trên nền Ubuntu 24.04 LTS'],
      ],
    },
    map: {
      title: 'Sơ đồ phòng máy',
      lead: 'Máy giáo viên và máy học sinh nối với nhau qua mạng của trường.',
    },
    lab: {
      title: 'Phòng máy',
      lead: 'Công cụ này cài và thiết lập sẵn phần mềm quản lý lớp học. Máy giáo viên hiện mã 6 số, máy học sinh nhập mã là vào lớp.',
      points: [
        'Xem màn hình cả lớp, chiếu màn hình của mình.',
        'Khóa máy học sinh, điều khiển từng máy.',
        'Gửi tin nhắn, gửi tệp, tắt máy cả phòng.',
      ],
      image: shot('phong-may-ma', 'Công cụ Phòng máy trên máy giáo viên hiện mã ghép nối 6 số cho máy học sinh'),
      choiceTitle: 'Hai phần mềm để chọn',
      choices: [
        ['Veyon', 'khuyên dùng', 'Làm được mọi thứ ở trên, dùng chung được với máy Windows có Veyon.'],
        ['Epoptes', 'nhẹ hơn', 'Dành cho phòng máy 2 GB RAM.'],
      ],
      note: 'Các máy chỉ cần cùng mạng dây hoặc Wi-Fi của trường. Trong giờ học không cần Internet.',
    },
    oldPcs: {
      title: 'Máy cũ 2 GB RAM',
      lead: 'Bản Xfce nhẹ hơn bản Cinnamon khoảng 170 MB RAM. Chạy thử từ USB, mở Kiểm tra driver là biết máy nào trong phòng dùng được.',
      image: shot('du-driver', 'Kiểm tra driver báo máy đã đủ driver, Wi-Fi, mạng dây, đồ họa, âm thanh và Bluetooth đều hoạt động (phần cứng mẫu)'),
      link: ['Xem trang Kiểm tra driver →', '/kiem-tra-driver/'],
    },
    textbook: {
      title: 'Đúng chữ trong sách Tin học',
      lead: 'Bản Xfce để giao diện tiếng Anh như trong sách: New, Folder, Copy, Paste. Muốn giao diện tiếng Việt thì chọn lúc cài.',
      points: [
        'Chuột phải có New ▸ Folder và mẫu Word, Excel, PowerPoint.',
        'Khung bên trái là cây thư mục như Windows Explorer.',
        'Bộ gõ tiếng Việt bật sẵn, kiểu Telex.',
      ],
      image: shot('new-folder', 'Trình quản lý tệp giao diện tiếng Anh: chuột phải chọn New ▸ Folder, khung bên trái là cây thư mục'),
    },
    apps: {
      title: 'Phần mềm học tập',
      lead: 'Nhóm Giáo dục trong App Center có 19 ứng dụng, gồm cả Veyon cho phòng máy. Chọn thứ cần dùng rồi bấm Cài.',
      groups: [
        ['Làm quen với máy tính', [
          ['GCompris', 'Hơn 180 trò chơi học tập cho bé 2–10 tuổi'],
          ['Tux Paint', 'Vẽ tranh, giao diện tiếng Việt'],
          ['Klavaro', 'Luyện gõ 10 ngón, có bài tiếng Việt'],
        ]],
        ['Lập trình', [
          ['KTurtle', 'Ra lệnh cho chú rùa vẽ hình'],
          ['Scratch 3 (TurboWarp)', 'Kéo thả, không cần mạng, mở được tệp .sb3'],
          ['Thonny', 'Viết Python cho người mới học'],
        ]],
        ['Toán, khoa học, soạn bài', [
          ['GeoGebra', 'Hình học, đồ thị hàm số'],
          ['Stellarium', 'Bầu trời sao 3D, cần card đồ họa khá'],
          ['eXeLearning', 'Soạn bài giảng điện tử, xuất ra SCORM'],
        ]],
      ],
      image: shot('nhom-giao-duc', 'App Center, nhóm Giáo dục, với các phần mềm học tập và dung lượng của từng phần mềm'),
    },
    steps: {
      title: 'Cài cho cả phòng máy',
      lead: 'Làm trên một máy trước, rồi cài các máy còn lại.',
      items: [
        ['Ghi ISO ra USB', 'Bản Xfce cho máy 2 GB, bản Cinnamon cho máy từ 4 GB RAM. USB từ 4 GB.'],
        ['Chạy thử trên một máy', 'Khởi động từ USB, mở Kiểm tra driver xem máy còn thiếu gì.'],
        ['Cài lên các máy', 'Bấm Cài đặt CaramOS trên màn hình nền.'],
        ['Thiết lập máy giáo viên', 'Mở Phòng máy, chọn Máy giáo viên, đặt tên phòng. Để trang có mã 6 số mở trong lúc ghép.'],
        ['Ghép máy học sinh', 'Mở Phòng máy, chọn Máy học sinh, chọn phòng rồi nhập mã.'],
        ['Cài phần mềm học tập', 'Mở App Center, chọn trong nhóm Giáo dục.'],
      ],
      downloads: ['Tải bản Xfce (2,9 GB)', 'Tải bản Cinnamon (2,9 GB)'],
    },
    faq: {
      title: 'Câu hỏi thường gặp',
      items: [
        ['Trường dùng CaramOS có mất phí không?', 'Không, bao nhiêu máy cũng miễn phí, kể cả Veyon, Epoptes, ONLYOFFICE và phần mềm học tập trong App Center. Phần mềm trả phí thì vẫn cần giấy phép, kể cả khi chạy trên Linux.'],
        ['Trường học có nên dùng Linux cho phòng máy Tin học không?', 'Nên, nếu phòng máy chủ yếu học soạn văn bản, Scratch, Python và dùng web. Bài nào cần phần mềm chỉ có trên Windows thì giữ lại vài máy Windows có bản quyền.'],
        ['Phòng máy 2 GB RAM thì dùng bản nào?', 'Bản Xfce. Khi thiết lập máy giáo viên thì chọn Epoptes cho nhẹ.'],
        ['Giao diện tiếng Anh thì có gõ tiếng Việt được không?', 'Được. Bộ gõ bật sẵn kiểu Telex, bấm Ctrl+Shift để chuyển giữa tiếng Việt và tiếng Anh. Muốn gõ VNI thì mở Cài đặt Lotus ▸ Tổng quan ▸ Kiểu gõ.'],
        ['Phòng máy còn vài máy Windows thì sao?', 'Cài Veyon trên các máy Windows đó là dùng chung được. Công cụ Phòng máy chỉ thiết lập máy CaramOS.'],
        ['Có cần Internet không?', 'Cần khi cài phần mềm và nhận bản cập nhật. Trong giờ học, các máy chỉ cần cùng mạng của trường.'],
        ['Cập nhật cả phòng thế nào?', 'Mỗi máy tự kiểm tra và cài bản mới, khoảng 15 phút sau khi mở máy. Máy còn ở bản cũ hơn 1.5.0 thì mở Trung tâm cập nhật rồi bấm Cập nhật ngay một lần.'],
        ['Đang dùng bản Cinnamon, đổi sang bản Xfce được không?', 'Phải cài mới từ ISO Xfce. Phòng máy và phần mềm học tập có trên cả hai bản.'],
      ],
    },
    contact: {
      title: 'Góp ý',
      lead: 'Phòng máy của trường cần thêm gì, hay có chỗ nào chưa ổn? Viết cho bọn mình.',
      subject: 'CaramOS Giáo dục',
      orgLabel: 'Trường',
      messagePlaceholder: 'Ví dụ: muốn thu bài của cả lớp về máy giáo viên sau giờ thực hành.',
    },
  },
  // Vietnamese: short on purpose, like the page above. Checked against CaramOS Doanh nghiệp 0.4.2 (HUONG-DAN.md).
  business: {
    seo: {
      title: 'Linux cho doanh nghiệp: CaramOS miễn phí, quản lý từ một máy',
      description: 'Linux cho doanh nghiệp, miễn phí và hợp pháp. CaramOS Doanh nghiệp quản lý máy văn phòng từ một máy: thiết lập theo phòng ban, kiểm kê ra Excel, hỗ trợ từ xa.',
      ogAlt: 'CaramOS Doanh nghiệp: một máy quản lý cho cả văn phòng',
    },
    cta: 'Góp ý',
    hero: {
      title: 'CaramOS Doanh nghiệp',
      lead: 'Quản lý máy tính của cả công ty từ một máy, ngay trong mạng nội bộ.',
      cta: 'Cách bắt đầu',
      mapLink: 'Xem sơ đồ',
      facts: [
        ['Miễn phí', 'cho mọi máy chạy CaramOS, bản Cinnamon hoặc Xfce'],
        ['Không cần đám mây', 'máy quản lý là một máy CaramOS ở văn phòng'],
        ['Tắt sẵn mọi tính năng', 'bạn bật từng thứ, cho cả công ty hoặc một phòng ban'],
      ],
      // CaramOS Doanh nghiệp 0.4.2 on a CaramOS 1.6.0 VM with a demo company: machine names and addresses are made up.
      image: shot('doanh-nghiep', 'Trang Tổng quan của CaramOS Doanh nghiệp: 7 máy nhân viên đang bật, 1 máy xin vào công ty chờ duyệt'),
    },
    map: {
      title: 'Sơ đồ văn phòng',
      lead: 'Máy quản lý gửi thiết lập, máy nhân viên làm theo và báo lại tình trạng.',
    },
    settings: {
      title: 'Thiết lập cho từng phòng ban',
      lead: 'Đặt cho cả công ty, từng phòng ban hoặc từng máy. Ví dụ phòng Kế toán chặn USB, phòng Kinh doanh vẫn vào được Facebook.',
      head: ['Nhóm thiết lập', 'Đặt được những gì'],
      rows: [
        ['Hình nền', 'Ảnh của công ty, ảnh riêng cho Tết, 30/4, ngày thành lập. Khóa được để nhân viên không tự đổi.'],
        ['Trình duyệt', 'Trang chủ, dấu trang, chặn mạng xã hội, video, trò chơi cả ngày hoặc chỉ trong giờ làm.'],
        ['Ứng dụng', 'Ứng dụng phải có và ứng dụng không được cài.'],
        ['Máy in', 'Cài máy in mạng cho mọi máy, chọn máy in mặc định.'],
        ['Wi-Fi', 'Mạng Wi-Fi của công ty cho máy xách tay.'],
        ['USB lưu trữ', 'Cho dùng, chỉ đọc hoặc chặn. Chuột, máy in và USB token ký số vẫn dùng được.'],
        ['Thư mục và ổ dùng chung', 'Màn hình nền, Tài liệu của nhân viên nằm trên máy chủ hoặc NAS. Thư mục chung hiện sẵn trong trình quản lý tệp.'],
        ['Lịch bật/tắt máy', 'Tắt cuối ngày, bật lại buổi sáng. Máy báo trước và cho hoãn.'],
        ['Khóa màn hình, tường lửa', 'Tự khóa khi không dùng. Máy khác trong mạng không kết nối vào được.'],
        ['Máy dùng chung', 'Phiên khách không cần tài khoản, hoặc đóng băng để máy sạch lại sau mỗi lần khởi động.'],
      ],
    },
    inventory: {
      title: 'Tài sản và bản quyền',
      lead: 'Mỗi máy tự gửi cấu hình về máy quản lý. Bạn ghi thêm mã tài sản, hạn bảo hành, rồi xuất danh sách ra Excel.',
      figures: [
        ['/assets/shots/tai-san.webp', 'Trang Tài sản: mỗi máy có mã tài sản, người dùng và vị trí đặt máy', 'Tài sản'],
        ['/assets/shots/ban-quyen.webp', 'Trang Bản quyền phần mềm: ứng dụng trên các máy, xếp theo loại giấy phép', 'Bản quyền phần mềm'],
      ],
      columns: [
        ['Máy tự gửi', ['Mẫu máy, số serial', 'CPU, RAM, ổ đĩa, pin', 'Ứng dụng đã cài']],
        ['Bạn ghi thêm', ['Mã tài sản, ngày mua, giá', 'Hạn bảo hành', 'Người dùng, vị trí đặt máy']],
        ['Máy quản lý báo khi', ['Ổ đĩa sắp đầy hoặc sắp hỏng', 'Bản vá bảo mật chờ quá 7 ngày', 'Máy lâu không bật']],
      ],
    },
    actions: {
      title: 'Thao tác từ xa',
      lead: 'Gửi tới một máy, một phòng ban hoặc cả công ty.',
      points: ['Khóa máy, gửi tin nhắn.', 'Khởi động lại, tắt máy, có đếm ngược.', 'Cập nhật CaramOS và bản vá bảo mật.', 'Mở USB tạm thời cho một máy.'],
      image: shot('thao-tac-may', 'Trang của một máy nhân viên trên máy quản lý, với các nút khóa máy, gửi tin nhắn, hỗ trợ từ xa, khởi động lại, tắt máy'),
    },
    help: {
      title: 'Hỗ trợ từ xa',
      lead: 'Nhân viên bấm Nhờ IT hỗ trợ. IT chỉ thấy màn hình khi nhân viên đồng ý, và nhân viên bấm Dừng được bất cứ lúc nào.',
      image: shot('ho-tro-tu-xa', 'Hộp hỏi trên máy nhân viên khi IT muốn hỗ trợ từ xa, có nút Từ chối, Chỉ cho xem và Cho phép'),
    },
    privacy: {
      title: 'Không theo\u00a0dõi nhân\u00a0viên',
      lead: 'Công ty đặt thiết lập cho máy, nhưng không xem được nhân viên làm gì trên máy.',
      neverTitle: 'Không có',
      never: ['Chụp hay quay màn hình lén', 'Ghi lại phím đã gõ', 'Lưu lịch sử web', 'Định vị máy', 'Đọc tin nhắn', 'Chạy lệnh tùy ý trên máy nhân viên'],
      alwaysTitle: 'Nhân viên luôn biết',
      always: [
        'Trang “Máy bạn do công ty quản lý” ghi rõ công ty đã bật những gì.',
        'Khởi động lại hay tắt máy từ xa đều có đếm ngược.',
      ],
      law: 'Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 yêu cầu công ty cho người lao động biết các biện pháp kỹ thuật dùng trên máy của họ.',
      image: ['/assets/shots/may-do-cong-ty-quan-ly.webp', 'Cửa sổ “Máy bạn do công ty quản lý” trên máy nhân viên, có phần công ty không xem được: màn hình, chữ đang gõ, trang web, tin nhắn'],
    },
    security: {
      title: 'An toàn trong mạng nội bộ',
      items: [
        ['Ghép bằng mã 6 số', 'Máy nhân viên chỉ làm theo thiết lập có chữ ký của máy quản lý.'],
        ['Mỗi máy một khóa riêng', 'Mật khẩu không bao giờ gửi đi dạng chữ rõ.'],
        ['Nhật ký và sao lưu', 'Mọi thay đổi đều được ghi lại. Máy quản lý hỏng thì khôi phục sang máy khác, không phải ghép lại từng máy.'],
      ],
    },
    steps: {
      title: 'Cách bắt đầu',
      lead: 'Làm với vài máy trước, rồi mở rộng ra cả công ty.',
      items: [
        ['Cài CaramOS Doanh nghiệp', 'Có trong App Center, nhóm Dùng cho công ty. Cài trên máy quản lý và từng máy nhân viên.'],
        ['Chọn máy quản lý', 'Một máy CaramOS luôn bật trong giờ làm việc.'],
        ['Ghép máy nhân viên', 'Máy quản lý hiện mã 6 số, dùng được trong 10 phút. Nhập mã đó trên từng máy nhân viên.'],
        ['Bật tính năng', 'Cho cả công ty hoặc từng phòng ban.'],
        ['Báo cho nhân viên', 'Ghi rõ những gì công ty quản lý trên máy, ví dụ trong nội quy lao động.'],
      ],
      image: ['/assets/shots/ghep-may.webp', 'Trang Thêm máy trên máy quản lý hiện mã 6 số để nhập trên từng máy nhân viên'],
    },
    faq: {
      title: 'Câu hỏi thường gặp',
      items: [
        ['CaramOS Doanh nghiệp có mất phí không?', 'Không. Bọn mình duy trì dự án bằng tiền ủng hộ của người dùng.', ['Ủng hộ CaramOS', '/support/']],
        ['Có quản lý được máy Windows không?', 'Không, chỉ quản lý được máy chạy CaramOS.'],
        ['Doanh nghiệp có nên dùng Linux không?', 'Nên, với máy chủ yếu soạn văn bản, làm bảng tính, dùng web, Zalo và máy in. Máy cần phần mềm chỉ có trên Windows thì giữ Windows có bản quyền.'],
        ['Có phải mua bản quyền phần mềm không?', 'CaramOS, ONLYOFFICE và LibreOffice thì không, công ty cài bao nhiêu máy cũng được. Phần mềm trả phí vẫn cần giấy phép, kể cả khi chạy trên Linux.'],
        ['Dùng Windows lậu bị phạt bao nhiêu?', 'Theo Nghị định 341/2025/NĐ-CP, sao chép phần mềm trái phép bị phạt từ 5 triệu đồng, công ty bị phạt gấp đôi.'],
        ['Dùng MISA, hóa đơn điện tử, chữ ký số được không?', 'MISA AMIS, meInvoice và ký số từ xa thì mở trên trình duyệt. MISA SME chỉ chạy trên Windows, bạn mở máy Windows đó từ xa bằng Remmina.', ['Xem trang Chữ ký số', '/chu-ky-so/']],
        ['Mất mạng tới máy chủ thì tệp của nhân viên ra sao?', 'Tệp tạm lưu trên máy và nhân viên được báo. Có mạng lại thì tệp tự chuyển lên máy chủ.'],
        ['Muốn đổi sang máy quản lý khác thì sao?', 'Trên máy cũ, vào Sao lưu rồi bấm Chuyển sang máy khác để lấy mã 6 số. Trên máy mới, chọn Nhận vai trò từ máy quản lý cũ rồi nhập mã.'],
      ],
    },
    contact: {
      title: 'Góp ý',
      lead: 'Công ty bạn cần thêm gì, hay có chỗ nào chưa ổn? Viết cho bọn mình.',
      subject: 'CaramOS Doanh nghiệp',
      orgLabel: 'Công ty',
      messagePlaceholder: 'Ví dụ: muốn xem dung lượng ổ đĩa còn trống của từng máy theo tháng.',
    },
  },
  contactForm: {
    kind: 'Bạn muốn gửi',
    kinds: ['Góp ý', 'Yêu cầu tính năng'],
    name: 'Tên của bạn',
    message: 'Nội dung',
    required: 'bắt buộc',
    messageError: 'Viết vài dòng để bọn mình hiểu bạn cần gì.',
    submit: 'Gửi qua email',
    privacy: 'Thư đi từ ứng dụng email của bạn tới bọn mình. Trang này không lưu lại gì.',
    opened: 'Ứng dụng email của bạn đã mở một thư viết sẵn: bấm gửi là xong. Không thấy thư? Chép nội dung rồi gửi tới',
    copy: 'Chép nội dung thư',
    copied: 'Đã chép',
    channelsTitle: 'Liên hệ',
    channels: [
      ['mail', 'Email', links.contactEmail, `mailto:${links.contactEmail}`],
      ['facebook', 'Facebook', 'facebook.com/mrd.900s', links.contactFacebook],
    ],
    mail: { kind: 'Loại', name: 'Tên', message: 'Nội dung', from: 'Gửi từ' },
  },
});

Object.assign(copy.en, {
  anchors: { map: 'map', start: 'get-started', faq: 'questions', contact: 'contact' },
  diagramWords: { to: 'to', both: 'both ways with' },
  education: {
    seo: {
      title: 'Linux for schools: free computer labs on 2 GB PCs | CaramOS',
      description: 'CaramOS is free Linux for schools, lab management included: Veyon or Epoptes over the school network, one-click learning apps, and an Xfce edition for 2 GB PCs.',
      ogAlt: 'CaramOS Computer Lab: the teacher’s computer shows a pupil’s screen and the 6-digit pairing code',
    },
    hero: {
      title: 'CaramOS for education',
      lead: 'A free computer lab that runs on old computers too. Teachers see and control the pupils’ computers from their own.',
      download: 'Download Xfce',
      downloadNote: '2.9 GB, for computers with 2 GB of RAM',
      contact: 'Send feedback',
      image: shot('en/education', 'Veyon Master on the teacher’s computer: the screens of six pupils drawing, practising typing and writing Python'),
      facts: [
        ['Free on every computer', 'open source, GPL-3.0'],
        ['Runs on 2 GB of RAM', 'the Xfce edition uses about 610 MB right after start'],
        ['Security updates until 2029', 'based on Ubuntu 24.04 LTS'],
      ],
    },
    map: {
      title: 'How the lab fits together',
      lead: 'The teacher’s and the pupils’ computers talk over the school network.',
    },
    lab: {
      title: 'Computer Lab',
      lead: 'This tool installs and sets up the classroom software. The teacher’s computer shows a 6-digit code; pupils’ computers type it to join.',
      points: [
        'See every screen, and show your own to the class.',
        'Lock the pupils’ computers, or take control of one.',
        'Send messages and files, and turn the whole lab off.',
      ],
      image: shot('en/lab-code', 'The Computer Lab tool on the teacher’s computer showing the 6-digit code for pupils’ computers'),
      choiceTitle: 'Two programs to choose from',
      choices: [
        ['Veyon', 'recommended', 'Does everything above, and works with Windows computers that have Veyon.'],
        ['Epoptes', 'lighter', 'For labs with 2 GB of RAM.'],
      ],
      note: 'The computers only need the same school network, cable or Wi-Fi. Lessons need no internet.',
    },
    oldPcs: {
      title: 'Old computers with 2 GB of RAM',
      lead: 'The Xfce edition uses about 170 MB less RAM than Cinnamon. Start a computer from the USB stick and open Driver Check to see whether it will do.',
      image: shot('en/drivers-ok', 'Driver Check says every driver is in place (sample hardware)'),
      link: ['See the Driver Check page →', '/en/driver-check/'],
    },
    textbook: {
      title: 'Files and folders',
      lead: 'Lessons about files work the way pupils expect.',
      points: [
        'Right-click has New ▸ Folder, and Word, Excel and PowerPoint templates.',
        'On the left is a folder tree, as in Windows Explorer.',
      ],
      image: shot('new-folder', 'The file manager: right-click New ▸ Folder, with the folder tree on the left'),
    },
    apps: {
      title: 'Learning apps',
      lead: 'The Education group in the App Center has 19 apps: 17 for learning, plus Veyon for the lab. Tick what you need and click Install.',
      groups: [
        ['First steps with a computer', [
          ['GCompris', 'Over 180 learning games for ages 2 to 10'],
          ['Tux Paint', 'Drawing for children, with stamps and sounds'],
          ['Klavaro', 'Touch typing, step by step'],
        ]],
        ['Programming', [
          ['KTurtle', 'Give orders to a turtle that draws'],
          ['Scratch 3 (TurboWarp)', 'Block programming that works offline and opens .sb3 files'],
          ['Thonny', 'Python for beginners'],
        ]],
        ['Maths, science, lesson building', [
          ['GeoGebra', 'Geometry and graphs'],
          ['Stellarium', 'A 3D night sky; needs decent graphics'],
          ['eXeLearning', 'Build lessons and export them as SCORM'],
        ]],
      ],
      image: shot('en/education-apps', 'The Education group in the App Center: GCompris, Scratch 3, GeoGebra and Tux Paint, each with its size'),
    },
    steps: {
      title: 'Set up a whole lab',
      lead: 'Do one computer first, then the others.',
      items: [
        ['Write the ISO to a USB stick', 'Xfce for computers with 2 GB of RAM, Cinnamon for 4 GB or more. The stick needs 4 GB.'],
        ['Try it on one computer', 'Start it from the USB stick and open Driver Check to see what is missing.'],
        ['Install the computers', 'Click Install CaramOS on the desktop.'],
        ['Set up the teacher’s computer', 'Open Computer Lab, choose Teacher’s computer and name the room. Keep the page with the code open while you pair.'],
        ['Pair the pupils’ computers', 'Open Computer Lab, choose Student’s computer, pick the room and type the code.'],
        ['Install the learning apps', 'Open the App Center and choose from the Education group.'],
      ],
      downloads: ['Download Xfce (2.9 GB)', 'Download Cinnamon (2.9 GB)'],
    },
    faq: {
      title: 'Common questions',
      items: [
        ['Does the school pay for CaramOS?', 'No, on any number of computers. Veyon, Epoptes, ONLYOFFICE and the learning apps in the App Center are free for schools too. Paid software still needs its licence, on Linux as well.'],
        ['Should a school run its lab on Linux?', 'Yes, if lessons are mostly documents, Scratch, Python and the web. For lessons that need Windows-only software, keep a few licensed Windows computers.'],
        ['Which edition for a lab with 2 GB of RAM?', 'Xfce. When you set up the teacher’s computer, choose Epoptes to keep it light.'],
        ['Which languages does it speak?', 'English and Vietnamese for CaramOS’s own apps. The desktop follows the language you choose when installing, where Linux Mint is translated.'],
        ['The lab still has some Windows computers?', 'Install Veyon on them and they join the same class. The Computer Lab tool itself only sets up CaramOS computers.'],
        ['Does it need the internet?', 'To install apps and get updates, yes. During lessons the computers only need the school network.'],
        ['How does the whole lab get updates?', 'Each computer checks for a new version about 15 minutes after it starts, and installs it by itself. On a version older than 1.5.0, open the Update Center and click Update now once.'],
        ['Can a Cinnamon computer switch to Xfce?', 'Only with a fresh install from the Xfce ISO. Computer Lab and the learning apps are in both editions.'],
      ],
    },
    contact: {
      title: 'Feedback',
      lead: 'What does your school’s lab still need, or what isn’t working well? Write to us.',
      subject: 'CaramOS Education',
      orgLabel: 'School',
      messagePlaceholder: 'For example: collect the whole class’s work on the teacher’s computer after a lesson.',
    },
  },
  business: {
    seo: {
      title: 'Linux for small offices: CaramOS Business, free',
      description: 'Free Linux for office computers. CaramOS Business runs office PCs from one computer: settings by department, an asset list in Excel, remote help.',
      ogAlt: 'CaramOS Business: one admin computer for the whole office',
    },
    cta: 'Feedback',
    hero: {
      title: 'CaramOS Business',
      lead: 'Manage all the company’s computers from one of them, on your own network.',
      cta: 'How to start',
      mapLink: 'See the diagram',
      facts: [
        ['Free', 'for every computer on CaramOS, Cinnamon or Xfce'],
        ['No cloud needed', 'the admin computer is a CaramOS computer in your office'],
        ['Everything starts off', 'turn on what you need, for the company or one department'],
      ],
      // CaramOS Business 0.4.2 on a CaramOS 1.6.0 VM with a demo company: machine names and addresses are made up.
      image: shot('en/business', 'The Overview page of CaramOS Business: 6 of 7 employee machines are on, 1 needs a look and 1 is waiting for approval'),
    },
    map: {
      title: 'How the office fits together',
      lead: 'The admin computer sends the settings. Staff computers follow them and report how they are.',
    },
    settings: {
      title: 'Settings for each department',
      lead: 'Set them for the whole company, a department or one computer. Accounting can block USB drives while Sales keeps Facebook.',
      head: ['Settings group', 'What you can set'],
      rows: [
        ['Wallpaper', 'The company’s picture, with others for holidays. Lock it so staff cannot change it.'],
        ['Browser', 'Home page and bookmarks. Block social networks, video or games all day or only in working hours.'],
        ['Apps', 'Apps that must be there, and apps that may not be installed.'],
        ['Printers', 'Network printers on every computer, with a default one.'],
        ['Wi-Fi', 'The company’s Wi-Fi, for laptops.'],
        ['USB storage', 'Allowed, read-only or blocked. Mice, printers and signing tokens keep working.'],
        ['Folders and shared drives', 'Staff Desktop and Documents live on your server or NAS. Shared folders show up in the file manager.'],
        ['Power schedule', 'Off at the end of the day, on again in the morning. Computers warn first and can postpone.'],
        ['Screen lock, firewall', 'Lock when idle. Other computers on the network cannot connect in.'],
        ['Shared machines', 'A guest session with no account, or a frozen computer that starts clean every time.'],
      ],
    },
    inventory: {
      title: 'Assets and licences',
      lead: 'Each computer sends its hardware to the admin computer. Add asset codes and warranty dates, then export the list to Excel.',
      figures: [
        ['/assets/shots/en/business-machines.webp', 'The Employee machines page: front-desk-01 waits for approval, automatic inventory is on, and the asset list can be exported', 'Employee machines'],
        ['/assets/shots/en/business-licences.webp', 'The Software licences page: the apps on the machines, and a WPS Office Business licence bought for 1 machine but found on 2', 'Software licences'],
      ],
      columns: [
        ['Each computer sends', ['Model, serial number', 'CPU, RAM, disks, battery', 'Installed apps']],
        ['You add', ['Asset code, purchase date, price', 'End of the warranty', 'User and location']],
        ['You are told when', ['A disk is nearly full or failing', 'A security fix has waited over 7 days', 'A computer has not been on for long']],
      ],
    },
    actions: {
      title: 'Remote actions',
      lead: 'Send them to one computer, a department or the whole company.',
      points: ['Lock a computer, or send a message.', 'Restart or shut down, with a countdown.', 'Update CaramOS and security fixes.', 'Allow USB drives on one computer for a while.'],
      image: shot('en/business-actions', 'The page of accounting-01 on the admin computer, with buttons to lock it, send a message, help remotely, restart, shut down and update'),
    },
    help: {
      title: 'Remote help',
      lead: 'Staff click Ask IT for help. IT sees the screen only after they agree, and they can stop it at any time.',
      image: shot('en/business-remote-help', 'The question on the employee’s computer: Alex wants to help you remotely, with the buttons Refuse, Let them only see and Allow'),
    },
    privacy: {
      title: 'No spying on\u00a0staff',
      lead: 'The company sets up its computers. It cannot see what people do on them, unless they accept remote help.',
      neverTitle: 'Not included',
      never: ['Secret screenshots or recordings', 'Keystroke logging', 'Browsing history', 'Location tracking', 'Reading messages', 'Running any command on a staff computer'],
      alwaysTitle: 'Staff always know',
      always: [
        'The “Managed by the company” page lists what the company has turned on.',
        'A remote restart or shutdown always shows a countdown.',
      ],
      law: 'Tell staff what is managed on their computers. Many countries, Vietnam among them, require it by law.',
      image: ['/assets/shots/en/business-managed.webp', 'The Managed by the company window on an employee’s computer: what the company does here, and what it cannot see, such as the screen and what you type'],
    },
    security: {
      title: 'Safe on the office network',
      items: [
        ['Paired with a 6-digit code', 'Staff computers follow only settings signed by the admin computer.'],
        ['A key for each computer', 'Passwords never travel as plain text.'],
        ['Log and backup', 'Every change is written down. If the admin computer fails, restore the backup on another one; nothing needs pairing again.'],
      ],
    },
    steps: {
      title: 'How to start',
      lead: 'Begin with a few computers, then add the rest.',
      items: [
        ['Install CaramOS Business', 'It is in the App Center, under For your company. Install it on the admin computer and on each staff computer.'],
        ['Choose the admin computer', 'A CaramOS computer that is on during working hours.'],
        ['Pair the staff computers', 'The admin computer shows a 6-digit code for 10 minutes. Type it on each staff computer.'],
        ['Turn features on', 'For the whole company, or one department.'],
        ['Tell your staff', 'Write down what the company manages on their computers, for example in the staff rules.'],
      ],
      image: ['/assets/shots/en/business-pairing.webp', 'The Add machines page on the admin computer, with the 6-digit code to type on each staff computer'],
    },
    faq: {
      title: 'Common questions',
      items: [
        ['Does CaramOS Business cost anything?', 'No. Donations from users keep the project going.', ['Support CaramOS', '/support/']],
        ['Can it manage Windows computers?', 'No, only computers running CaramOS.'],
        ['Should a company use Linux?', 'Yes, for computers that mostly handle documents, spreadsheets, the web, chat and printing. Keep a licensed Windows where a program needs it.'],
        ['What about programs that only run on Windows?', 'Keep one Windows computer for them and open it remotely with Remmina, from the App Center.'],
        ['Does it need the internet?', 'Only to download apps and updates. Settings, inventory and remote help stay on the office network.'],
        ['Do we need to buy software licences?', 'Not for CaramOS, ONLYOFFICE or LibreOffice, on any number of computers. Paid software still needs its licence, on Linux as well.'],
        ['What happens to files when the server is down?', 'They stay on the computer for now, and the employee is told. Once the server is back, they move there by themselves.'],
        ['How do I move to another admin computer?', 'On the old one, open Backup and click Hand over to another machine to get a 6-digit code. On the new one, choose Take over from the old admin machine and type it.'],
      ],
    },
    contact: {
      title: 'Feedback',
      lead: 'What does your company still need, or what isn’t working well? Write to us.',
      subject: 'CaramOS Business',
      orgLabel: 'Company',
      messagePlaceholder: 'For example: a monthly report of the free disk space on each computer.',
    },
  },
  contactForm: {
    kind: 'Type',
    kinds: ['Feedback', 'Feature request'],
    name: 'Your name',
    message: 'Message',
    required: 'required',
    messageError: 'Write a few lines so we understand what you need.',
    submit: 'Send by email',
    privacy: 'The message goes from your email app to us. This page keeps nothing.',
    opened: 'Your email app has opened a ready-made message: send it and you are done. No message? Copy the text and send it to',
    copy: 'Copy the message',
    copied: 'Copied',
    channelsTitle: 'Contact',
    channels: [
      ['mail', 'Email', links.contactEmail, `mailto:${links.contactEmail}`],
      ['facebook', 'Facebook', 'facebook.com/mrd.900s', links.contactFacebook],
    ],
    mail: { kind: 'Type', name: 'Name', message: 'Message', from: 'Sent from' },
  },
});

// Pixel sizes of the screenshots, so every <img> reserves its space before it loads (no layout shift).
const imageSizes = {
  'app-center-edu-140.webp': [1080, 675], 'app-center-remove.webp': [330, 310], 'app-center.webp': [1160, 832],
  'boot-menu-131.webp': [800, 600], 'cinnamon-desktop-140.webp': [1280, 800], 'cinnamon-files-140.webp': [1280, 800],
  'control-center-dark.webp': [440, 480], 'control-center-light.webp': [440, 480], 'desktop-dark.webp': [1600, 1000],
  'driver-check.webp': [1080, 860], 'first-login.webp': [1600, 1000], 'help-form.webp': [1000, 880],
  'help-menu.webp': [420, 560], 'go-tieng-viet-150.webp': [752, 555],
  'island-dock-en.webp': [900, 190], 'island-dock.webp': [900, 190], 'lab-code-140.webp': [620, 433],
  'lab-veyon-140.webp': [1072, 670], 'printer-canon-driver-check.webp': [1000, 540], 'start-menu-131.webp': [866, 640],
  'update-available-131.webp': [720, 301], 'update-center-131.webp': [800, 815], 'update-done.webp': [720, 219],
  'update-progress.webp': [720, 271], 'xfce-desktop-140.webp': [1280, 800], 'xfce-files-140.webp': [1280, 800],
  'xfce-desktop-150.webp': [1280, 800], 'xfce-files-150.webp': [1280, 800],
  // 1.5.0
  'first-login-150.webp': [1280, 800], 'app-center-store-150.webp': [1280, 800],
  'update-center-auto-150.webp': [600, 727], 'windows-transfer-150.webp': [700, 680],
  'unicode-convert-150.webp': [1002, 594], 'nd30-menu-150.webp': [442, 314], 'lunar-cinnamon-150.webp': [518, 948],
  'lunar-xfce-150.webp': [582, 920],
  // App Center 0.3.0, as shipped with 1.5.0; CaramOS Doanh nghiệp 0.3.0 on CaramOS 1.5.0 (demo company, demo names)
  'app-center-edu-150.webp': [800, 575],
  'business-overview-030.webp': [1280, 752],
};

export function sizeOf(src) {
  if (src.startsWith('/assets/shots/')) return { width: 1600, height: 1000 };
  const size = imageSizes[src.split('/').pop()];
  return size ? { width: size[0], height: size[1] } : {};
}

// Screenshots with a smaller copy for phones, named <name>-<width>w.webp.
export const smallCopies = { 'first-login.webp': 800, 'first-login-150.webp': 800, 'cinnamon-desktop-140.webp': 640, 'xfce-desktop-140.webp': 640,
  'xfce-desktop-150.webp': 640 };

export function srcSetOf(src) {
  const name = src.split('/').pop();
  const small = smallCopies[name];
  if (!small) return undefined;
  return `${src.replace(/\.webp$/, `-${small}w.webp`)} ${small}w, ${src} ${imageSizes[name][0]}w`;
}

// Typography for every visible string: curly quotes instead of straight ones, a no-break space between a number and
// its unit so "2,9 GB" never splits across two lines, and word joiners around the dash of a range so "52–79 MB" or
// "8:00–12:00" stays whole; the ▸ of a menu path stays with the word before it ("Mới ▸ Thư mục"); MISA-CA never
// breaks at its hyphen.
export function typeset(value) {
  if (typeof value === 'string') {
    return value.replace(/"([^"]*)"/g, '“$1”').replace(/(\d) (GB|MB|MiB|KB|GHz|giây|phút)(?![\p{L}])/gu, '$1 $2')
      .replace(/(\d)–(\d)/g, '$1\u2060–\u2060$2').replace(/ ▸/g, '\u00a0▸')
      // A word joiner keeps provider names such as MISA-CA, FPT-CA and VNPT-CA on one line.
      .replace(/([A-Za-z])-CA\b/g, '$1-\u2060CA');
  }
  if (Array.isArray(value)) return value.map(typeset);
  if (value && typeof value === 'object') {
    for (const key of Object.keys(value)) value[key] = typeset(value[key]);
  }
  return value;
}
// The Digital signatures page (/chu-ky-so/, /en/digital-signatures/); its words are in signing-content.js.
const signing = signingCopy(links);
Object.assign(copy.vi, { signing: signing.vi });
Object.assign(copy.en, { signing: signing.en });
// The Contact page (/lien-he/, /en/contact/); its words are in contact-content.js.
const contact = contactCopy(links);
Object.assign(copy.vi, { contact: contact.vi });
Object.assign(copy.en, { contact: contact.en });
// The Vietnamese typing page (/go-tieng-viet/, /en/vietnamese-typing/); its words are in typing-content.js. The home
// page's typing section (typingHome) sums it up and links to it.
const typing = typingCopy();
Object.assign(copy.vi, {
  typing: typing.vi,
  typingHome: {
    title: 'Bật máy lên là gõ được tiếng Việt',
    lead: 'Cả hai bản CaramOS đều cài sẵn bộ gõ Lotus, kiểu Telex. Đăng nhập vào là gõ được, y như máy Windows bật sẵn Unikey.',
    points: [
      'Gõ `tieengs Vieetj` ra “tiếng Việt”. Quen VNI thì đổi trong Cài đặt Lotus.',
      'Cần gõ tiếng Anh thì bấm Ctrl+Shift, chữ V ở thanh tác vụ đổi thành chữ A.',
      'Chạy thử từ USB, chưa cài vào máy, cũng đã gõ được.',
      'Văn bản cũ gõ bằng phông .VnTime, VNI-Times thì bấm chuột phải, chọn Chuyển mã sang Unicode.',
    ],
    image: [`${shots}/go-tieng-viet-150.webp`, 'Gõ tiếng Việt trong trình soạn thảo ngay sau khi cài CaramOS 1.5.2; khay hệ thống hiện chữ V'],
    link: 'Xem hướng dẫn gõ tiếng Việt trên Linux',
  },
});
Object.assign(copy.en, {
  typing: typing.en,
  typingHome: {
    title: 'Type Vietnamese from the first login',
    lead: 'Both CaramOS editions come with the Lotus input method installed and on, typing Telex, like a Windows computer with Unikey already running.',
    points: [
      '`tieengs Vieetj` gives “tiếng Việt”. Prefer VNI? Switch in the Lotus settings.',
      'Press Ctrl+Shift for English; the V in the tray turns into an A.',
      'The live session from USB types Vietnamese too, before you install.',
      'Old documents typed in .VnTime or VNI-Times: right-click and choose Convert to Unicode.',
    ],
    image: [`${shots}/go-tieng-viet-150.webp`, 'Typing Vietnamese in the text editor right after installing CaramOS 1.5.2; the tray shows V'],
    link: 'Read the guide to Vietnamese typing on Linux',
  },
});
// The printers page (/may-in/, /en/printers/; page 'printing', since `printers` is the home page's printer section);
// its words are in printers-content.js. The model counts come from the lists the home page shows.
const printing = printersCopy(links, {
  usb: canonUsbPrinters.length + captdriverPrinters.length,
  lan: networkPrinters.length,
});
Object.assign(copy.vi, { printing: printing.vi });
Object.assign(copy.en, { printing: printing.en });
// The App Center page (/app-center/, /en/app-center/; page 'appcenter'); its words are in appcenter-content.js.
const appcenter = appCenterCopy(links);
Object.assign(copy.vi, { appcenter: appcenter.vi });
Object.assign(copy.en, { appcenter: appcenter.en });
// The pages that took over sections of the home page: Hỏi đáp, Có gì mới, Tính năng, Cộng đồng (src/InfoPages.jsx). Their
// words are in info-content.js; the questions, the changes and the features themselves stay here. `questions.faq` is the
// full list Hỏi đáp shows and describes as FAQPage (scripts/prerender.mjs); the home page shows and describes its own few.
const info = infoCopy(links);
for (const lang of ['vi', 'en']) {
  Object.assign(copy[lang], info[lang]);
  copy[lang].questions.faq = copy[lang].faq;
  // CaramOS Looks, Driver Check, Feedback & Help, automatic updates (src/PartPage.jsx); the gallery is on the home page too
  for (const [name, part] of Object.entries(partPages)) copy[lang][name] = part[lang];
  copy[lang].lookGallery = lookGallery[lang];
  // When a computer does not get the new version (src/GuidePage.jsx)
  copy[lang].guide = guideCopy[lang];
  // From Linux Mint to CaramOS (src/GuidePage.jsx too): in the menu, right under how to upgrade, once the page is open
  if (CONVERT !== 'closed') copy[lang].convert = convertCopy[lang];
  if (CONVERT === 'open') {
    const help = copy[lang].menu.find(([, items]) => Array.isArray(items) && items.some(([, target]) => target === '#hoi-5'))[1];
    help.splice(1, 0, [convertCopy[lang].navName, convertPaths[lang]]);
  }
  // CaramOS 1.7 to 2 (src/GuidePage.jsx): in the menu right under how to upgrade, once the page is open
  if (UPGRADE !== 'closed') copy[lang].upgrade = upgradeCopy[lang];
  if (UPGRADE === 'open') {
    const help = copy[lang].menu.find(([, items]) => Array.isArray(items) && items.some(([, target]) => target === '#hoi-5'))[1];
    help.splice(1, 0, [upgradeCopy[lang].navName, upgradePaths[lang]]);
  }
}

typeset(copy.vi);
typeset(copy.en);

// Đồng hành (src/DongHanh.jsx): the monthly support of CaramOS and VNLF, paid by bank transfer with the code in the QR.
const moneyVi = (n) => `${new Intl.NumberFormat('vi-VN').format(n)}đ`;
const moneyEn = (n) => `${new Intl.NumberFormat('en-US').format(n)} VND`;
export const dongHanhCopy = {
  vi: {
    button: 'Đồng hành',
    title: 'Đồng hành cùng CaramOS',
    lead: 'Mỗi tháng CaramOS và VNLF cần khoảng 5 triệu đồng để duy trì hạ tầng và làm tiếp CaramOS. Quét mã QR bằng ứng dụng ngân hàng, bao nhiêu cũng quý.',
    month: (month) => `Tháng ${Number(String(month).slice(5))}`,
    money: moneyVi,
    of: (goal) => `trên ${goal}`,
    percent: (p) => `${p}%`,
    progressLabel: (p) => `Đã đạt ${p}% mục tiêu tháng này`,
    count: (n) => (n ? `${n} lượt đồng hành` : 'Chưa có lượt đồng hành nào'),
    reached: 'Tháng này đã đủ mục tiêu, cảm ơn mọi người! Phần thêm giúp dự án có đà cho tháng sau.',
    full: 'Tháng này CaramOS và VNLF đã đủ. Cảm ơn mọi người rất nhiều!',
    fullShort: 'Đã đủ',
    fullNext: 'Đầu tháng sau, mã QR sẽ hiện lại.',
    qrAlt: 'Mã QR chuyển khoản để đồng hành cùng CaramOS',
    scan: 'Quét bằng ứng dụng ngân hàng',
    bank: 'Ngân hàng',
    account: 'Số tài khoản',
    holder: 'Chủ tài khoản',
    content: 'Nội dung',
    copy: 'Chép',
    copied: 'Đã chép',
    copyLabel: (what) => `Chép ${what.toLowerCase()}`,
    contentLong: 'Nội dung chuyển khoản',
    cardNote: 'Ghi thêm tên sau nội dung nếu muốn hiện tên.',
    nameHint: (code) => `Nội dung phải có chữ ${code} thì khoản chuyển mới được tính. Muốn hiện tên, ghi thêm phía sau, ví dụ: ${code} Nguyen Van A. Tên hiện ra đã được che bớt.`,
    noAccount: 'Chưa có thông tin tài khoản nhận.',
    recentTitle: 'Vừa đồng hành',
    anonymous: 'Một người đồng hành',
    other: 'Cách ủng hộ khác: MoMo, PayPal, Ko-fi',
    loading: 'Đang tải số liệu tháng này…',
    failed: 'Chưa tải được số liệu tháng này. Bạn thử lại sau nhé.',
    close: 'Đóng',
  },
  en: {
    button: 'Support',
    title: 'Support CaramOS',
    lead: 'Each month CaramOS and VNLF need about 5 million VND to keep the servers running and CaramOS moving. Scan the QR with your banking app; any amount helps.',
    month: (month) => new Date(`${month}-01T00:00:00Z`).toLocaleString('en-US', { month: 'long', timeZone: 'UTC' }),
    money: moneyEn,
    of: (goal) => `of ${goal}`,
    percent: (p) => `${p}%`,
    progressLabel: (p) => `${p}% of this month's goal`,
    count: (n) => (n ? `${n} ${n === 1 ? 'gift' : 'gifts'}` : 'No gifts yet'),
    reached: "This month's goal is reached, thank you! More helps the project into next month.",
    full: 'CaramOS and VNLF have what they need this month. Thank you all so much!',
    fullShort: 'Covered',
    fullNext: 'The QR comes back at the start of next month.',
    qrAlt: 'Bank transfer QR to support CaramOS',
    scan: 'Scan with your banking app',
    bank: 'Bank',
    account: 'Account number',
    holder: 'Account holder',
    content: 'Transfer note',
    copy: 'Copy',
    copied: 'Copied',
    copyLabel: (what) => `Copy ${what.toLowerCase()}`,
    contentLong: 'Transfer note',
    cardNote: 'Add your name after the note to show it.',
    nameHint: (code) => `The transfer counts when its note has ${code}. To show your name, add it after the code, for example ${code} Nguyen Van A. Names show partly hidden.`,
    noAccount: 'The receiving account is not set yet.',
    recentTitle: 'Recent supporters',
    anonymous: 'A supporter',
    other: 'Other ways: MoMo, PayPal, Ko-fi',
    loading: "Loading this month's numbers…",
    failed: "This month's numbers did not load. Please try again later.",
    close: 'Close',
  },
};
