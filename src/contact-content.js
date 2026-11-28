// The Contact page (/lien-he/, /en/contact/), in Vietnamese and English. content.js adds it to copy.vi and copy.en
// as `contact`, before its typography pass. Every address comes from `links` in content.js (owner, 2026-11-28:
// "thêm trang liên hệ, gắn các fanpage rồi email, telegram").
//
// channels: [icon, name, shown address, what it is for, href]. The icon is a name in App.jsx's SvgIcon, or 'github'
// for the GitHub mark.
const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export function contactCopy(links) {
  const mail = `mailto:${links.contactEmail}`;
  return {
    vi: {
      seo: {
        title: 'Liên hệ CaramOS, Linux cho người Việt',
        description: 'Email, nhóm Facebook, Telegram, Discord và GitHub của CaramOS và Vietnam Linux Family: hỏi đáp, góp ý, báo lỗi, hay đề nghị sửa thông tin trên trang.',
      },
      navName: 'Liên hệ',
      hero: {
        title: 'Liên hệ với bọn mình',
        lead: 'CaramOS do cộng đồng Vietnam Linux Family (VNLF) làm. Bạn có câu hỏi, góp ý, muốn báo lỗi hay cần sửa thông tin trên trang, hãy chọn kênh nào tiện nhất.',
      },
      channelsTitle: 'Các kênh liên hệ',
      channels: [
        ['mail', 'Email', links.contactEmail, 'Góp ý, hợp tác, báo chí, và đề nghị sửa hoặc gỡ thông tin trên trang.', mail],
        ['facebook', 'Nhóm Facebook', bare(links.facebook), 'Hỏi đáp và chia sẻ kinh nghiệm với cộng đồng VNLF.', links.facebook],
        ['facebook', 'Facebook của chủ dự án', bare(links.contactFacebook), 'Nhắn trực tiếp cho người phụ trách CaramOS.', links.contactFacebook],
        ['telegram', 'Telegram', bare(links.telegram), 'Trao đổi nhanh, thông báo và thảo luận cộng đồng.', links.telegram],
        ['discord', 'Discord', bare(links.discord), 'Hỗ trợ kỹ thuật và phối hợp dự án theo từng kênh.', links.discord],
        ['github', 'GitHub', bare(links.issues), 'Báo lỗi kỹ thuật, kèm cách làm lại lỗi đó.', links.issues],
        ['website', 'Website VNLF', bare(links.vnlf), 'Bài viết và tài nguyên của Vietnam Linux Family.', links.vnlf],
      ],
      onComputer: {
        title: 'Ngay trên máy CaramOS',
        text: 'Bấm dấu ? ở bên phải thanh tác vụ để mở Góp ý & hỗ trợ. Bạn gửi góp ý hoặc báo lỗi ngay từ máy, kèm thông tin máy để bọn mình tìm ra lỗi nhanh hơn; bỏ chọn ô Gửi kèm thông tin máy này nếu bạn không muốn gửi. Chỉ đội VNLF xem thông tin này, và địa chỉ email, địa chỉ IP, tên máy, tên người dùng của bạn đã được xóa.',
      },
      makers: {
        // The Digital signatures page's disclaimer links here.
        id: 'sua-thong-tin',
        title: 'Bạn là tác giả phần mềm được nhắc trên trang?',
        text: 'Trang Chữ ký số ghi phân tích chủ quan của VNLF về một số phần mềm của bên ngoài. Nếu bạn là tác giả hoặc đại diện của phần mềm đó và cần sửa thông tin hay muốn gỡ phần nói về phần mềm của mình, hãy gửi email kèm đường dẫn trang và phần cần sửa. Bọn mình sẽ xem và trả lời.',
        button: 'Gửi email',
        mail: `${mail}?subject=${encodeURIComponent('Đề nghị sửa thông tin trên trang CaramOS')}`,
      },
    },
    en: {
      seo: {
        title: 'Contact CaramOS, Linux for Vietnamese users',
        description: 'Email, Facebook, Telegram, Discord and GitHub for CaramOS and Vietnam Linux Family: questions, feedback, bug reports, or a correction to the site.',
      },
      navName: 'Contact',
      hero: {
        title: 'Get in touch',
        lead: 'CaramOS is made by the Vietnam Linux Family (VNLF) community. For questions, feedback, bug reports or a correction to the site, pick whichever channel suits you.',
      },
      channelsTitle: 'Ways to reach us',
      channels: [
        ['mail', 'Email', links.contactEmail, 'Feedback, partnerships, press, and requests to correct or remove information on the site.', mail],
        ['facebook', 'Facebook group', bare(links.facebook), 'Questions and experience shared with the VNLF community.', links.facebook],
        ['facebook', 'The project lead on Facebook', bare(links.contactFacebook), 'Message the person in charge of CaramOS directly.', links.contactFacebook],
        ['telegram', 'Telegram', bare(links.telegram), 'Quick chat, announcements and community discussion.', links.telegram],
        ['discord', 'Discord', bare(links.discord), 'Technical help and project work, channel by channel.', links.discord],
        ['github', 'GitHub', bare(links.issues), 'Technical bug reports, with the steps to reproduce them.', links.issues],
        ['website', 'VNLF website', bare(links.vnlf), 'Articles and resources from Vietnam Linux Family.', links.vnlf],
      ],
      onComputer: {
        title: 'Right on your CaramOS computer',
        text: 'Click the ? at the right of the taskbar to open Feedback & Help. Send feedback or a bug report from the computer itself, with its details so we can find the problem faster; untick “Send this computer’s details” if you would rather not. Only the VNLF team sees them, with email and IP addresses, the computer’s name and your user name taken out.',
      },
      makers: {
        id: 'corrections',
        title: 'Did we write about your software?',
        text: 'The Digital signatures page gives VNLF’s own analysis of some apps made by others. If you made or represent one of them and need something corrected, or want the part about your software removed, email us the page address and what to change. We will look at it and reply.',
        button: 'Send an email',
        mail: `${mail}?subject=${encodeURIComponent('Correction request for the CaramOS site')}`,
      },
    },
  };
}
