// Words of the home page's showcase (Showcase.jsx) and of the pages its details moved to (DetailPage.jsx):
// /cap-nhat/, /tu-windows/, /driver-may-in/, /tinh-nang/, /hoi-dap/, /cong-dong/. The blocks on those pages are the
// ones the home page used to carry (features, whatsNew, printers, upgrade, release notes, FAQ, community, all in
// content.js); this file only holds their page titles, SEO words and the home page's short versions.
// Vietnamese is written first; English follows it. No fact here that content.js does not already state.
//
// pages: updatesPage, windowsPage, hardwarePage, featuresPage, faqPage, communityPage (the route names in
//              routes.js), each with seo {title, description}, navName (breadcrumb and menu), hero {title, lead}
// showcase     the home page: parts (one per part of CaramOS, each opening with its diagram and leading to its
//              page), more (small cards with a picture, to the features page), faqTitle, faqMore, communityMore

export function pagesCopy() {
  return {
    vi: {
      pages: {
        updatesPage: {
          seo: {
            title: 'Cập nhật CaramOS: bản mới tự cài, không phải cài lại máy',
            description: 'CaramOS tự cài bản mới trong lúc bạn làm việc. Xem máy tự cập nhật thế nào, cách đưa máy chạy bản cũ lên bản mới mà không cài lại, và có gì mới qua từng bản.',
          },
          navName: 'Cập nhật',
          hero: {
            title: 'Cập nhật CaramOS: bản mới tự cài, không phải cài lại máy',
            lead: 'Từ bản 1.5.0, máy tự kiểm tra và tự cài bản CaramOS mới trong lúc bạn làm việc. Máy đang chạy bản cũ cũng lên được bản mới, dữ liệu vẫn nguyên.',
          },
        },
        windowsPage: {
          seo: {
            title: 'Chuyển từ Windows sang Linux mà không mất dữ liệu | CaramOS',
            description: 'Chuyển dữ liệu từ Windows chép tài liệu, ảnh, tệp Zalo, dấu trang, thư Outlook sang CaramOS. Văn bản .VnTime cũ đọc được, tài liệu Word giữ đúng chữ, đúng trang.',
          },
          navName: 'Từ Windows',
          hero: {
            title: 'Chuyển từ Windows sang, dữ liệu đi theo',
            lead: 'Chuyển dữ liệu từ Windows chép tài liệu, ảnh, tệp Zalo, dấu trang và thư Outlook sang máy CaramOS, không sửa gì bên Windows. Văn bản cũ gõ bằng .VnTime đọc được, tài liệu Word giữ đúng chữ, đúng trang.',
          },
        },
        hardwarePage: {
          seo: {
            title: 'Cài driver trên Linux: Kiểm tra driver và máy in Canon | CaramOS',
            description: 'Kiểm tra driver của CaramOS báo máy còn thiếu gì, rồi cài driver card NVIDIA, Wi-Fi Broadcom và máy in Canon LBP2900, LBP6300dn bằng một nút, không phải gõ lệnh.',
          },
          navName: 'Driver và máy in',
          hero: {
            title: 'Driver và máy in trên Linux, cài bằng một nút',
            lead: 'Chạy thử CaramOS từ USB là Kiểm tra driver báo máy còn thiếu gì. Thiếu driver card NVIDIA, Wi-Fi Broadcom hay máy in Canon thì bấm một nút là cài.',
          },
        },
        featuresPage: {
          seo: {
            title: 'Tính năng CaramOS: App Center, Control Center, lịch âm, giao diện',
            description: 'Những gì có sẵn trong CaramOS: App Center cài ứng dụng bằng một nút, Control Center, Góp ý và hỗ trợ ngay trên thanh tác vụ, lịch âm trên đồng hồ, mỗi ngày một ảnh Việt Nam làm hình nền.',
          },
          navName: 'Tính năng',
        },
        faqPage: {
          seo: {
            title: 'Hỏi đáp về CaramOS, Linux cho người Việt',
            description: 'Câu hỏi thường gặp về CaramOS: có mất phí không, máy yếu dùng bản nào, cài Zalo, mở Word, Excel, máy in Canon, chuyển từ Windows sang, cập nhật và nâng cấp.',
          },
          navName: 'Hỏi đáp',
          hero: {
            lead: 'Những câu bọn mình được hỏi nhiều nhất. Chưa thấy câu của bạn thì bấm dấu ? ở góc phải thanh tác vụ để hỏi cộng đồng, hoặc gửi qua trang Liên hệ.',
          },
        },
        communityPage: {
          seo: {
            title: 'Cộng đồng CaramOS: Vietnam Linux Family, mã nguồn, người đóng góp',
            description: 'CaramOS do cộng đồng Vietnam Linux Family làm. Hỏi đáp, góp ý, báo lỗi qua Facebook, Telegram, Discord; mã nguồn mở theo GPL-3.0 trên GitHub, ai cũng đóng góp được.',
          },
          navName: 'Cộng đồng',
        },
      },
      showcase: {
        parts: {
          typing: {
            num: '01', name: 'Tiếng Việt',
            cta: 'Xem hướng dẫn gõ tiếng Việt trên Linux',
          },
          windows: {
            num: '02', name: 'Từ Windows',
            title: 'Chuyển từ Windows sang, dữ liệu đi theo',
            lead: 'Chuyển dữ liệu từ Windows chép tài liệu, ảnh, tệp Zalo, dấu trang và thư Outlook sang, không sửa gì bên Windows. Văn bản .VnTime cũ cũng đọc được.',
            cta: 'Xem cách chuyển từ Windows',
          },
          apps: {
            num: '03', name: 'Ứng dụng',
            cta: 'Xem App Center',
          },
          hardware: {
            num: '04', name: 'Driver và máy in',
            lead: 'Chạy thử từ USB là Kiểm tra driver báo máy còn thiếu gì. Thiếu driver card NVIDIA, Wi-Fi Broadcom hay máy in Canon thì bấm một nút là cài.',
            cta: 'Xem Kiểm tra driver và máy in',
          },
          updates: {
            num: '05', name: 'Cập nhật',
            lead: 'Máy kiểm tra bản mới khoảng 15 phút sau mỗi lần mở máy và lúc nửa đêm, rồi tự cài trong lúc bạn làm việc. Máy chạy bản cũ cũng lên bản mới mà không phải cài lại.',
            cta: 'Xem cách cập nhật và từng bản',
          },
          school: {
            num: '06', name: 'Trường học',
            lead: 'Công cụ Phòng máy thiết lập Veyon cho máy giáo viên và máy học sinh: chiếu màn hình lên cả phòng, khóa máy, học sinh vào lớp bằng mã 6 số. Bản Xfce chạy trên máy 2 GB.',
          },
          business: {
            num: '07', name: 'Doanh nghiệp',
            lead: 'CaramOS Doanh nghiệp miễn phí: đặt hình nền, trình duyệt, máy in, Wi-Fi và USB cho cả công ty hoặc từng phòng ban từ một máy quản lý, ngay trong mạng LAN.',
          },
          signing: {
            num: '08', name: 'Chữ ký số',
            title: 'Chữ ký số trên Linux',
            lead: 'App Center có bước Chữ ký số với ba phần mềm: Ký số CaramOS để kiểm tra và ký tệp PDF, cùng hai phần mềm của bên ngoài. Trang Chữ ký số ghi rõ chỗ nào bọn mình đã kiểm chứng.',
            cta: 'Xem trang Chữ ký số',
          },
          help: {
            num: '09', name: 'Hỗ trợ',
            cta: 'Xem Góp ý và hỗ trợ',
          },
        },
        moreTitle: 'Và còn nữa',
        moreLead: 'Những thứ nhỏ làm máy dễ dùng hằng ngày. Bấm vào để xem kỹ.',
        moreLink: 'Xem tất cả tính năng',
        faqTitle: 'Hỏi nhanh',
        faqMore: 'Xem tất cả câu hỏi',
        communityMore: 'Xem mã nguồn và người đóng góp',
        downloadTitle: 'Máy bạn hợp bản nào?',
      },
    },
    en: {
      pages: {
        updatesPage: {
          seo: {
            title: 'CaramOS updates: new versions install themselves, no reinstall',
            description: 'CaramOS installs new versions while you work. See how automatic updates work, how to bring an older computer to the new version without reinstalling, and what changed in each version.',
          },
          navName: 'Updates',
          hero: {
            title: 'CaramOS updates: new versions install themselves, no reinstall',
            lead: 'Since 1.5.0, the computer checks for and installs new CaramOS versions while you work. A computer on an older version moves to the new one too, with its data kept.',
          },
        },
        windowsPage: {
          seo: {
            title: 'Moving from Windows to Linux without losing your files | CaramOS',
            description: 'Windows Data Transfer copies documents, pictures, Zalo files, bookmarks and Outlook mail to CaramOS. Old .VnTime documents become readable; Word files keep their letters and pages.',
          },
          navName: 'From Windows',
          hero: {
            title: 'Coming from Windows? Bring your files along',
            lead: 'Windows Data Transfer copies documents, pictures, Zalo files, bookmarks and Outlook mail to the CaramOS computer and changes nothing on Windows. Old documents typed in .VnTime become readable, and Word files keep their letters and pages.',
          },
        },
        hardwarePage: {
          seo: {
            title: 'Drivers on Linux: Driver Check and Canon printers | CaramOS',
            description: 'CaramOS Driver Check tells you what the computer is missing, then installs NVIDIA, Broadcom Wi-Fi and Canon LBP2900 or LBP6300dn printer drivers with one click, no commands.',
          },
          navName: 'Drivers and printers',
          hero: {
            title: 'Drivers and printers on Linux, one click away',
            lead: 'Run CaramOS from USB and Driver Check says what the computer is missing. A missing NVIDIA, Broadcom Wi-Fi or Canon printer driver installs with one click.',
          },
        },
        featuresPage: {
          seo: {
            title: 'CaramOS features: App Center, Control Center, lunar dates, look',
            description: 'What CaramOS comes with: an App Center that installs apps with one click, the Control Center, Feedback and Help on the taskbar, lunar dates on the clock, and a photo of Vietnam as your wallpaper every day.',
          },
          navName: 'Features',
        },
        faqPage: {
          seo: {
            title: 'CaramOS FAQ: Linux for Vietnamese users',
            description: 'Common questions about CaramOS: does it cost anything, which edition for a slow computer, Zalo, Word and Excel, Canon printers, moving from Windows, updates and upgrades.',
          },
          navName: 'FAQ',
          hero: {
            lead: 'The questions we hear most. Not there? Click the ? on the right of the taskbar to ask the community, or write through the Contact page.',
          },
        },
        communityPage: {
          seo: {
            title: 'CaramOS community: Vietnam Linux Family, source code, contributors',
            description: 'CaramOS is made by the Vietnam Linux Family community. Ask, give feedback and report bugs on Facebook, Telegram and Discord; the source is open under the GPL-3.0 on GitHub.',
          },
          navName: 'Community',
        },
      },
      showcase: {
        parts: {
          typing: {
            num: '01', name: 'Vietnamese',
            cta: 'Read the guide to Vietnamese typing on Linux',
          },
          windows: {
            num: '02', name: 'From Windows',
            title: 'Coming from Windows? Bring your files along',
            lead: 'Windows Data Transfer copies documents, pictures, Zalo files, bookmarks and Outlook mail, and changes nothing on Windows. Old .VnTime documents become readable too.',
            cta: 'See how to move from Windows',
          },
          apps: {
            num: '03', name: 'Apps',
            cta: 'See the App Center',
          },
          hardware: {
            num: '04', name: 'Drivers and printers',
            lead: 'Run it from USB and Driver Check says what the computer is missing. A missing NVIDIA, Broadcom Wi-Fi or Canon printer driver installs with one click.',
            cta: 'See Driver Check and printers',
          },
          updates: {
            num: '05', name: 'Updates',
            lead: 'The computer checks for a new version about 15 minutes after each start and at midnight, then installs it while you work. Older computers move to the new version without reinstalling.',
            cta: 'See updates and every version',
          },
          school: {
            num: '06', name: 'Schools',
            lead: 'The Computer Lab tool sets up Veyon on the teacher’s and the pupils’ computers: show your screen to the whole lab, lock computers, and pupils join with a 6-digit code. The Xfce edition runs on 2 GB computers.',
          },
          business: {
            num: '07', name: 'Business',
            lead: 'CaramOS Business, free: set wallpaper, browser, printers, Wi-Fi and USB for the whole company or one department from one admin computer, on the office network.',
          },
          signing: {
            num: '08', name: 'Signatures',
            title: 'Digital signatures on Linux',
            lead: 'The App Center has a Digital signatures step with three apps: CaramOS Digital Signatures to check and sign PDF files, and two by others. The page says what we have checked.',
            cta: 'See the Digital signatures page',
          },
          help: {
            num: '09', name: 'Help',
            cta: 'See Feedback and Help',
          },
        },
        moreTitle: 'And more',
        moreLead: 'Small things that make the computer easy every day. Click one to see it closely.',
        moreLink: 'See every feature',
        faqTitle: 'Quick answers',
        faqMore: 'See every question',
        communityMore: 'See the source code and contributors',
        downloadTitle: 'Which edition suits your computer?',
      },
    },
  };
}
