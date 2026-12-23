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
const idsEn = ['what-is-caramos', 'is-it-free', 'old-2gb-computers', 'system-requirements', 'languages', 'chat-apps',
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
        lead: 'Những câu hay gặp trước khi cài và khi dùng CaramOS.',
        ids: idsVi,
        groups: groups(['Về CaramOS', 'Trước khi cài', 'Dùng hằng ngày', 'Cập nhật']),
        more: ['Chưa thấy câu bạn cần?', 'Hỏi cộng đồng', '/cong-dong/'],
      },
      changes: {
        seo: {
          title: `Có gì mới trong CaramOS ${VERSION}: thay đổi của từng bản`,
          description: 'CaramOS Looks (beta) trong bản 1.6.0, máy tự cập nhật, chuyển dữ liệu từ Windows, văn bản cũ, lịch âm, cùng ghi chú của từng bản phát hành.',
        },
        navName: 'Có gì mới',
        pain: 'Cập nhật xong chẳng biết có gì mới',
        title: 'Có gì mới',
        lead: 'Thay đổi lớn gần đây, rồi tới ghi chú của từng bản.',
        historyTitle: 'Lịch sử cập nhật',
        historyLead: 'Bản mới nhất ở trên cùng.',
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
        lead: 'Những gì có sẵn khi cài xong CaramOS.',
        navLabel: 'Trên trang này',
        // The index at the top: every feature, grouped by when you meet it; [name, one line, link].
        index: [
          ['Ngày đầu dùng máy', [
            ['Kiểm tra driver', 'Xem máy thiếu gì, cài bằng một nút.', '#feature-driver-check'],
            ['App Center', 'Tìm, cài và gỡ ứng dụng.', '#feature-app-center'],
            ['Chuyển từ Windows', 'Mang theo tài liệu, ảnh, dấu trang.', '#feature-windows-transfer'],
            ['Gõ tiếng Việt', 'Bộ gõ Lotus bật sẵn, Telex hay VNI.', '/go-tieng-viet/'],
            ['Máy in', 'Máy in Canon cài driver bằng một nút.', '/may-in/'],
          ]],
          ['Dùng hằng ngày', [
            ['CaramOS Looks', 'Sáu giao diện, sáng và tối. Bản beta.', '#feature-look'],
            ['Thanh tác vụ và menu Start', 'Bấm Super rồi gõ là tìm được.', '#feature-island-dock'],
            ['Control Center', 'Wi-Fi, âm lượng, chế độ tối.', '#feature-control-center'],
            ['Lịch âm', 'Ngày âm ngay trên đồng hồ.', '#feature-lunar'],
            ['Văn bản hành chính', 'Tám mẫu theo Nghị định 30.', '#feature-van-ban-hanh-chinh'],
            ['Hình nền Việt Nam', 'Mỗi ngày một ảnh.', '/wallpapers/'],
          ]],
          ['Giữ máy chạy tốt', [
            ['Tự cập nhật', 'Máy tự cài bản mới.', '#feature-auto-update'],
            ['Góp ý & hỗ trợ', 'Hỏi ngay trên thanh tác vụ.', '#feature-help'],
            ['Bản Xfce cho máy 2 GB', 'Khoảng 610 MB RAM khi vừa bật.', '/#download'],
            ['So với Linux Mint', 'Dung lượng, RAM, cập nhật bảo mật.', '#compare'],
          ]],
          ['Trường học, công ty', [
            ['Phòng máy', 'Giáo viên xem và điều khiển máy học sinh.', '/giao-duc/'],
            ['CaramOS Doanh nghiệp', 'Quản lý máy của công ty từ một máy.', '/doanh-nghiep/'],
            ['Chữ ký số', 'Ký số trên Linux: làm được gì, chưa được gì.', '/chu-ky-so/'],
          ]],
        ],
        windowsTab: 'Chuyển từ Windows',
        templates: {
          id: 'van-ban-hanh-chinh',
          tab: 'Văn bản hành chính',
          title: 'Văn bản hành chính',
          lead: 'Bấm chuột phải, chọn Mới ▸ Văn bản hành chính để mở mẫu công văn, quyết định, tờ trình, báo cáo, thông báo, giấy mời, biên bản theo Nghị định 30.',
          points: ['Văn bản cũ gõ bằng phông .VnTime, VNI-\u2060Times: bấm chuột phải vào tệp, chọn Chuyển mã sang Unicode.'],
          media: { type: 'shot', main: ['/assets/shots/van-ban-hanh-chinh.webp', 'Trình quản lý tệp: menu chuột phải Mới ▸ Văn bản hành chính với tám mẫu văn bản', 1600, 1000] },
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
        lead: 'Hỏi đáp, góp ý cùng Vietnam Linux Family (VNLF), hoặc cùng làm CaramOS trên GitHub.',
        channelsTitle: 'Kênh cộng đồng',
        channelsLead: 'Trên máy CaramOS, bấm dấu hỏi ở góc phải thanh tác vụ cũng hỏi được.',
        codeTitle: 'Cùng làm CaramOS',
        contributing: ['Đọc hướng dẫn đóng góp', `${links.repo}/blob/main/CONTRIBUTING.md`],
      },
    },
    en: {
      questions: {
        seo: {
          title: 'CaramOS FAQ: editions, languages, Windows files, updates',
          description: 'Is CaramOS free, which edition suits a 2 GB computer, is it in English, can it open Word and Excel files and print to a Canon printer? Answers to the questions people ask most.',
        },
        navName: 'FAQ',
        pain: 'Reading ten forum threads for one answer',
        title: 'FAQ',
        lead: 'What people often ask before installing CaramOS and while using it.',
        ids: idsEn,
        groups: groups(['About CaramOS', 'Before installing', 'Everyday use', 'Updates']),
        more: ['Your question is not here?', 'Ask on the community channels', '/en/community/'],
      },
      changes: {
        seo: {
          title: `What’s new in CaramOS ${VERSION}: every release’s changes`,
          description: 'What changed since CaramOS 1.5: desktop looks, automatic updates, moving from Windows, and the notes of every release.',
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
          title: 'CaramOS features: looks, App Center, drivers, updates',
          description: 'What CaramOS has after installing: desktop looks, a one-click App Center, Driver Check, background updates, moving from Windows, and tools for labs and offices.',
        },
        navName: 'Features',
        pain: 'Install Linux, then tweak everything yourself',
        title: 'Features',
        lead: 'What CaramOS comes with, from the first start to a whole computer lab. Click any item for the details.',
        navLabel: 'On this page',
        index: [
          ['Your first day', [
            ['Driver Check', 'Try it from USB and see what the computer lacks before installing.', '#feature-driver-check'],
            ['CaramOS Looks', 'CaramOS, Windows, macOS, Hyprland or Unity style, light and dark.', '/en/caramos-looks/'],
            ['Canon printers', 'Plug in an LBP2900, LBP6300dn… and get an Install driver button.', '/en/printers/'],
            ['App Center', 'Install, remove and update apps in one click, with the source shown.', '#feature-app-center'],
            ['Moving from Windows', 'Copy documents, photos, bookmarks, Outlook mail and fonts.', '#feature-windows-transfer'],
          ]],
          ['Every day', [
            ['Control Center', 'Wi-Fi, volume and dark mode in one place.', '#feature-control-center'],
            ['Taskbar', 'Three rounded islands that feel like Windows.', '#feature-island-dock'],
            ['Light or dark', 'One click, and the whole screen follows.', '#feature-look'],
            ['Vietnam wallpapers', 'A photo of Vietnam’s nature and landmarks every day.', '/wallpapers/'],
          ]],
          ['Keeping it running', [
            ['Automatic updates', 'New versions install themselves, no password, no reinstall.', '#feature-auto-update'],
            ['Feedback & help', 'Ask or report a bug right from the taskbar.', '#feature-help'],
            ['Xfce for 2 GB computers', 'About 610 MB of RAM after boot, for old computers and labs.', '/en/#download'],
            ['Compared with Linux Mint', 'What CaramOS adds and changes.', '#compare'],
          ]],
          ['For schools and companies', [
            ['Computer Lab', 'Teachers see, lock and control pupils’ computers, paired with a 6-digit code.', '/en/education/'],
            ['CaramOS Business', 'Manage staff computers from one PC, free.', '/en/business/'],
            ['Made for Vietnam', 'Vietnamese typing with Telex or VNI, and digital signatures.', '/en/vietnamese-typing/'],
          ]],
        ],
        pains: {
          'driver-check': 'Missing drivers found after the install',
          'app-center': 'Managing apps on Linux is torture',
          'auto-update': 'A forced restart in the middle of work',
          help: 'Digging through old forum threads',
          'control-center': 'Hunting through menus for Wi-Fi and volume',
          'island-dock': 'A strange taskbar where nothing is where you expect',
          look: 'A different look on every screen',
          'windows-transfer': 'Leaving your old files behind on Windows',
          // no lunar calendar and official templates in English: InfoPages.jsx leaves out what has no line here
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
        pain: 'Shouting into the void',
        title: 'Community',
        lead: 'Talk to us on GitHub, Discord or Telegram, or work on CaramOS with us. The groups are mostly in Vietnamese; English is welcome.',
        channelsTitle: 'Community channels',
        channelsLead: 'On a CaramOS computer, the ? at the right of the taskbar sends your question to the community too.',
        codeTitle: 'Work on CaramOS',
        contributing: ['Read the contribution guide (CONTRIBUTING_EN.md)', `${links.repo}/blob/main/CONTRIBUTING_EN.md`],
      },
    },
  };
}
