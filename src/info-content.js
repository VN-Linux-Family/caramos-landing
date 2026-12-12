// The words of four pages that took over sections of the home page (src/InfoPages.jsx), in Vietnamese and English.
// content.js adds them to copy.vi and copy.en before its typography pass. What the pages show is still the home
// page's content in content.js (faq, whatsNew, releaseNotes, features, compare, extras, ecosystem, openSource); this
// file holds what each page adds around it: its title, lead, search snippet, anchors and the few new lines.
//
//   questions  /hoi-dap/     /en/faq/          the 16 questions, in four groups, each with a stable id
//   changes    /co-gi-moi/   /en/whats-new/    the What's new tabs and every release's notes
//   tour       /tinh-nang/   /en/features/     Control Center, taskbar, look, moving from Windows, templates, Mint, extras
//   together   /cong-dong/   /en/community/    the community channels and the source code
//
// Facts, checked on 10/12/2026: the 1.0.x releases (1.0.1 to 1.0.20) were the public test releases; their
// developer notes are in the caramos-ota changelog on GitHub (packages/caramos-ota/debian/changelog), so the
// release history shows them as one entry.
import { VERSION } from '../server/release.js';

// A question's id is its anchor (/hoi-dap/#co-mat-phi-khong). The ids follow the order of copy[lang].faq.items, so
// a new question gets a new id at the same place; an id never changes once published.
const idsVi = ['caramos-la-gi', 'co-mat-phi-khong', 'may-yeu-ram-2gb', 'cau-hinh-may', 'tieng-viet-va-bo-go', 'cai-zalo',
  'chuyen-tu-windows', 'chay-thu-truoc-khi-cai', 'tu-cap-nhat', 'nang-cap-ban-cu', 'may-in-canon', 'thay-the-windows',
  'windows-10-het-ho-tro', 'word-excel', 'cai-co-mat-du-lieu', 'dung-ai'];
const idsEn = ['what-is-caramos', 'is-it-free', 'old-2gb-computers', 'system-requirements', 'vietnamese-typing', 'zalo',
  'moving-from-windows', 'try-before-installing', 'automatic-updates', 'upgrading-older-versions', 'canon-printers',
  'replacing-windows', 'windows-10-end-of-support', 'word-and-excel', 'losing-data', 'use-of-ai'];
// The groups of questions: [title, indexes into faq.items]. Every question is in exactly one group.
const groups = (titles) => [
  [titles[0], [0, 1, 11, 12, 15]],
  [titles[1], [2, 3, 7, 14]],
  [titles[2], [4, 5, 13, 10, 6]],
  [titles[3], [8, 9]],
];

export function infoCopy(links) {
  const changelog = `${links.repo}/blob/main/packages/caramos-ota/debian/changelog`;
  return {
    vi: {
      questions: {
        seo: {
          title: 'Hỏi đáp về CaramOS, Linux cho người Việt',
          description: 'CaramOS có mất phí không, máy 2 GB RAM dùng bản nào, có cài được Zalo, mở được Word, Excel, in được máy in Canon không? Câu trả lời cho những câu mọi người hay hỏi.',
        },
        navName: 'Hỏi đáp',
        pain: 'Hỏi về Linux, nhận lại câu trả lời tiếng Anh',
        title: 'Hỏi đáp',
        lead: 'Những câu mọi người hay hỏi trước khi cài và trong lúc dùng CaramOS.',
        ids: idsVi,
        groups: groups(['Về CaramOS', 'Trước khi cài', 'Dùng hằng ngày', 'Cập nhật']),
        more: ['Chưa thấy câu bạn cần?', 'Hỏi ở các kênh cộng đồng', '/cong-dong/'],
      },
      changes: {
        seo: {
          title: `Có gì mới trong CaramOS ${VERSION}: thay đổi của từng bản`,
          description: 'Những thay đổi từ CaramOS 1.5: máy tự cập nhật, chuyển dữ liệu từ Windows, văn bản cũ, lịch âm, cùng ghi chú của từng bản phát hành.',
        },
        navName: 'Có gì mới',
        pain: 'Cập nhật xong chẳng biết có gì mới',
        title: 'Có gì mới',
        lead: 'Những thay đổi lớn từ bản 1.5, rồi tới ghi chú của từng bản CaramOS.',
        historyTitle: 'Lịch sử cập nhật',
        historyLead: 'CaramOS phát hành chính thức từ bản 1.3.0; các bản 1.0.x trước đó là bản thử nghiệm công khai. Bản mới nhất ở trên cùng.',
        // The 17 releases 1.0.1 to 1.0.20 as one entry: their notes were written for developers.
        early: ['1.0.1–1.0.20', 'Bản thử nghiệm công khai', [
          'Dựng nền cho CaramOS: tiếng Việt, bộ gõ Lotus, thanh tác vụ, Control Center, hình nền, Chế độ tối và Trung tâm cập nhật.',
        ], ['Xem ghi chú kỹ thuật của các bản 1.0.x trên GitHub', changelog]],
      },
      tour: {
        seo: {
          title: 'Tính năng CaramOS: gõ tiếng Việt, App Center, driver, tự cập nhật',
          description: 'CaramOS có gì sau khi cài: gõ tiếng Việt, App Center cài ứng dụng 1 chạm, Kiểm tra driver, tự cập nhật, lịch âm, chuyển dữ liệu từ Windows, mẫu văn bản hành chính, phòng máy và công ty.',
        },
        navName: 'Tính năng',
        pain: 'Cài Linux xong phải tự chỉnh từng thứ',
        title: 'Tính năng',
        lead: 'Mọi thứ CaramOS có sẵn sau khi cài: gõ tiếng Việt, cài ứng dụng, cài driver, tự cập nhật, cho tới phòng máy, công ty và chữ ký số. Bấm vào từng mục để xem kỹ.',
        navLabel: 'Trên trang này',
        // The index at the top: every feature, grouped by when you meet it; [name, one line, link].
        index: [
          ['Ngày đầu dùng máy', [
            ['Kiểm tra driver', 'Chạy thử từ USB, biết máy thiếu gì trước khi cài.', '#feature-driver-check'],
            ['Gõ tiếng Việt', 'Bộ gõ Lotus, Telex hay VNI, gõ được ngay khi đăng nhập.', '/go-tieng-viet/'],
            ['Máy in Canon', 'Cắm LBP2900, LBP6300dn… là có nút Cài driver.', '/may-in/'],
            ['App Center', 'Cài, gỡ, cập nhật ứng dụng 1 chạm, ghi rõ nguồn cài.', '#feature-app-center'],
            ['Chuyển từ Windows', 'Chép tài liệu, ảnh, dấu trang, thư Outlook, phông chữ.', '#feature-windows-transfer'],
          ]],
          ['Dùng hằng ngày', [
            ['Control Center', 'Wi-Fi, âm lượng, chế độ tối ở cùng một chỗ.', '#feature-control-center'],
            ['Thanh tác vụ', 'Ba đảo bo tròn, quen tay như Windows.', '#feature-island-dock'],
            ['Sáng hay tối', 'Một lần bấm, cả màn hình đổi theo.', '#feature-look'],
            ['Lịch âm', 'Ngày âm ngay trên đồng hồ, đúng cả tháng nhuận.', '#feature-lunar'],
            ['Văn bản hành chính', 'Tám mẫu theo Nghị định 30, chuyển mã VNI, TCVN3.', '#feature-van-ban-hanh-chinh'],
            ['Hình nền Việt Nam', 'Mỗi ngày một ảnh thiên nhiên, cảnh đẹp Việt Nam.', '/wallpapers/'],
          ]],
          ['Giữ máy chạy tốt', [
            ['Tự cập nhật', 'Bản mới tự cài, không hỏi mật khẩu, không cài lại máy.', '#feature-auto-update'],
            ['Góp ý & hỗ trợ', 'Hỏi ngay trên thanh tác vụ, người Việt trả lời.', '#feature-help'],
            ['Bản Xfce cho máy 2 GB', 'Khoảng 610 MB RAM khi vừa bật, hợp máy cũ, phòng máy.', '/#download'],
            ['So với Linux Mint gốc', 'Những gì CaramOS thêm và đổi.', '#compare'],
          ]],
          ['Cho trường học và công ty', [
            ['Phòng máy', 'Giáo viên xem, khóa, điều khiển máy học sinh, ghép bằng mã 6 số.', '/giao-duc/'],
            ['CaramOS Doanh nghiệp', 'Quản lý máy nhân viên từ một máy, miễn phí.', '/doanh-nghiep/'],
            ['Chữ ký số', 'Ký số trên Linux: làm được gì, chưa được gì.', '/chu-ky-so/'],
          ]],
        ],
        // Pain lines above the sections of this page (home page style).
        pains: {
          'driver-check': 'Cài xong mới biết máy thiếu driver',
          'app-center': 'Quản lý ứng dụng trên Linux là cực hình',
          'auto-update': 'Đang làm thì máy đòi khởi động lại',
          help: 'Gặp lỗi phải đi hỏi bằng tiếng Anh',
          'control-center': 'Chỉnh Wi-Fi, âm lượng phải lục từng menu',
          'island-dock': 'Thanh tác vụ lạ lẫm, tìm mãi không ra',
          look: 'Mỗi màn hình một kiểu giao diện',
          lunar: 'Máy chẳng biết hôm nay mùng mấy',
          'windows-transfer': 'Đổi sang Linux là bỏ lại dữ liệu cũ',
          'van-ban-hanh-chinh': 'Soạn công văn lại căn lề từ đầu',
        },
        windowsTab: 'Chuyển từ Windows',
        templates: {
          id: 'van-ban-hanh-chinh',
          tab: 'Văn bản hành chính',
          title: 'Tám mẫu văn bản hành chính có sẵn',
          lead: 'Cần soạn công văn hay tờ trình thì mở mẫu có sẵn, khỏi phải tự căn lề, chọn phông.',
        },
      },
      together: {
        seo: {
          title: 'Cộng đồng CaramOS: kênh hỏi đáp và mã nguồn',
          description: 'Hỏi đáp, góp ý về CaramOS trên Facebook, Telegram, Discord của Vietnam Linux Family (VNLF). Mã nguồn GPL-3.0 trên GitHub: hướng dẫn đóng góp, cách dựng ISO, người đóng góp.',
        },
        navName: 'Cộng đồng',
        pain: 'Gặp lỗi phải đi hỏi bằng tiếng Anh',
        title: 'Cộng đồng',
        lead: 'Hỏi, góp ý ở các kênh của Vietnam Linux Family (VNLF), hoặc cùng làm CaramOS trên GitHub.',
        channelsTitle: 'Kênh cộng đồng',
        channelsLead: 'Trên máy CaramOS, bấm dấu ? ở góc phải thanh tác vụ cũng gửi được câu hỏi tới cộng đồng.',
        codeTitle: 'Cùng làm CaramOS',
        contributing: ['Đọc hướng dẫn đóng góp (CONTRIBUTING.md)', `${links.repo}/blob/main/CONTRIBUTING.md`],
      },
    },
    en: {
      questions: {
        seo: {
          title: 'CaramOS FAQ: Linux for Vietnamese users',
          description: 'Is CaramOS free, which edition suits a 2 GB computer, does Zalo work, can it open Word and Excel files and print to a Canon printer? Answers to the questions people ask most.',
        },
        navName: 'FAQ',
        pain: 'Asking about Linux, getting answers in English',
        title: 'FAQ',
        lead: 'What people often ask before installing CaramOS and while using it.',
        ids: idsEn,
        groups: groups(['About CaramOS', 'Before installing', 'Everyday use', 'Updates']),
        more: ['Your question is not here?', 'Ask on the community channels', '/en/community/'],
      },
      changes: {
        seo: {
          title: `What’s new in CaramOS ${VERSION}: every release’s changes`,
          description: 'What changed since CaramOS 1.5: automatic updates, moving from Windows, old documents, lunar dates, and the notes of every release.',
        },
        navName: 'What’s new',
        pain: 'Updated, with no idea what changed',
        title: 'What’s new',
        lead: 'The big changes since 1.5, then the notes of every CaramOS release.',
        historyTitle: 'Release history',
        historyLead: 'CaramOS has had official releases since 1.3.0; the 1.0.x versions before it were public test releases. The latest is at the top.',
        early: ['1.0.1–1.0.20', 'Public test releases', [
          'Laid the groundwork: Vietnamese defaults, the Lotus input method, the taskbar, Control Center, wallpapers, Dark mode and the Update Center.',
        ], ['Technical notes of the 1.0.x releases on GitHub', changelog]],
      },
      tour: {
        seo: {
          title: 'CaramOS features: Vietnamese typing, App Center, drivers, updates',
          description: 'What CaramOS has after installing: Vietnamese typing, a one-click App Center, Driver Check, automatic updates, the lunar calendar, moving from Windows, official templates, labs and companies.',
        },
        navName: 'Features',
        pain: 'Install Linux, then tweak everything yourself',
        title: 'Features',
        lead: 'Everything CaramOS comes with after installing: Vietnamese typing, apps, drivers, automatic updates, and on to computer labs, companies and digital signatures. Click any item for the details.',
        navLabel: 'On this page',
        index: [
          ['Your first day', [
            ['Driver Check', 'Try it from USB and see what the computer lacks before installing.', '#feature-driver-check'],
            ['Vietnamese typing', 'The Lotus input method, Telex or VNI, ready at login.', '/en/vietnamese-typing/'],
            ['Canon printers', 'Plug in an LBP2900, LBP6300dn… and get an Install driver button.', '/en/printers/'],
            ['App Center', 'Install, remove and update apps in one click, with the source shown.', '#feature-app-center'],
            ['Moving from Windows', 'Copy documents, photos, bookmarks, Outlook mail and fonts.', '#feature-windows-transfer'],
          ]],
          ['Every day', [
            ['Control Center', 'Wi-Fi, volume and dark mode in one place.', '#feature-control-center'],
            ['Taskbar', 'Three rounded islands that feel like Windows.', '#feature-island-dock'],
            ['Light or dark', 'One click, and the whole screen follows.', '#feature-look'],
            ['Lunar calendar', 'Lunar dates on the clock, leap months included.', '#feature-lunar'],
            ['Official documents', 'Eight templates to Decree 30, VNI and TCVN3 conversion.', '#feature-official-templates'],
            ['Vietnam wallpapers', 'A photo of Vietnam’s nature and landmarks every day.', '/wallpapers/'],
          ]],
          ['Keeping it running', [
            ['Automatic updates', 'New versions install themselves, no password, no reinstall.', '#feature-auto-update'],
            ['Feedback & help', 'Ask right from the taskbar, answered in Vietnamese.', '#feature-help'],
            ['Xfce for 2 GB computers', 'About 610 MB of RAM after boot, for old computers and labs.', '/en/#download'],
            ['Compared with Linux Mint', 'What CaramOS adds and changes.', '#compare'],
          ]],
          ['For schools and companies', [
            ['Computer Lab', 'Teachers see, lock and control pupils’ computers, paired with a 6-digit code.', '/en/education/'],
            ['CaramOS Business', 'Manage staff computers from one PC, free.', '/en/business/'],
            ['Digital signatures', 'Signing on Linux: what works, what does not.', '/en/digital-signatures/'],
          ]],
        ],
        pains: {
          'driver-check': 'Missing drivers found after the install',
          'app-center': 'Managing apps on Linux is torture',
          'auto-update': 'A forced restart in the middle of work',
          help: 'Asking for help in English on foreign forums',
          'control-center': 'Hunting through menus for Wi-Fi and volume',
          'island-dock': 'A strange taskbar where nothing is where you expect',
          look: 'A different look on every screen',
          lunar: 'A computer that ignores the lunar calendar',
          'windows-transfer': 'Leaving your old files behind on Windows',
          'official-templates': 'Setting the margins of every official letter by hand',
        },
        windowsTab: 'Moving from Windows',
        templates: {
          id: 'official-templates',
          tab: 'Official templates',
          title: 'Eight official document templates',
          lead: 'An official letter or a submission starts from a ready template, with the margins and fonts already set.',
        },
      },
      together: {
        seo: {
          title: 'CaramOS community: channels and source code',
          description: 'Ask about CaramOS and send feedback on the Vietnam Linux Family (VNLF) Facebook, Telegram and Discord. GPL-3.0 source code on GitHub: contribution guide, building the ISO, contributors.',
        },
        navName: 'Community',
        pain: 'Asking for help in English on foreign forums',
        title: 'Community',
        lead: 'Ask questions and send feedback on the Vietnam Linux Family (VNLF) channels, or work on CaramOS with us on GitHub.',
        channelsTitle: 'Community channels',
        channelsLead: 'On a CaramOS computer, the ? at the right of the taskbar sends your question to the community too.',
        codeTitle: 'Work on CaramOS',
        contributing: ['Read the contribution guide (CONTRIBUTING_EN.md)', `${links.repo}/blob/main/CONTRIBUTING_EN.md`],
      },
    },
  };
}
