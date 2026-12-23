// The Contact page (/lien-he/, /en/contact/), in Vietnamese and English. content.js adds it to copy.vi and copy.en
// as `contact`, before its typography pass. Every address comes from `links` in content.js (owner, 2026-11-28:
// "thêm trang liên hệ, gắn các fanpage rồi email, telegram").
//
// channels: [icon, name, shown address, what it is for, href]. The icon is a name in App.jsx's SvgIcon, or 'github'
// for the GitHub mark.
// CaramOS 1.6.0 windows on its wallpaper, all the same size (public/assets/shots, each with an -800w copy for phones).
const shot = (name, alt) => [`/assets/shots/${name}.webp`, alt, 1600, 1000];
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
        title: 'Liên hệ',
        lead: 'CaramOS do cộng đồng Vietnam Linux Family (VNLF) làm.',
      },
      channelsTitle: 'Nhắn cho bọn mình',
      channels: [
        ['mail', 'Email', links.contactEmail, 'Hợp tác, báo chí, sửa thông tin trên trang.', mail],
        ['facebook', 'Nhóm Facebook', bare(links.facebook), 'Hỏi đáp với cộng đồng.', links.facebook],
        ['facebook', 'Facebook của chủ dự án', bare(links.contactFacebook), 'Nhắn riêng cho người phụ trách CaramOS.', links.contactFacebook],
        ['telegram', 'Telegram', bare(links.telegram), 'Trò chuyện, nhận thông báo.', links.telegram],
        ['discord', 'Discord', bare(links.discord), 'Hỗ trợ kỹ thuật, cùng làm CaramOS.', links.discord],
        ['github', 'GitHub', bare(links.issues), 'Báo lỗi kỹ thuật.', links.issues],
        ['website', 'Website VNLF', bare(links.vnlf), 'Bài viết của Vietnam Linux Family.', links.vnlf],
      ],
      onComputer: {
        title: 'Ngay trên máy CaramOS',
        text: 'Bấm dấu ? ở góc phải thanh tác vụ để hỏi, báo lỗi hay góp ý.',
        image: shot('ho-tro', 'Cửa sổ Góp ý & hỗ trợ với ba mục Nhờ giúp đỡ, Báo lỗi, Góp ý và ô mô tả vấn đề'),
        link: ['Xem Góp ý & hỗ trợ', '/gop-y-ho-tro/'],
      },
      makers: {
        // The Digital signatures page's disclaimer links here.
        id: 'sua-thong-tin',
        title: 'Sửa thông tin trên trang',
        text: 'Trang viết về phần mềm của bạn mà chưa đúng, hoặc bạn muốn gỡ phần đó? Gửi email cho bọn mình, kèm đường dẫn và chỗ cần sửa.',
        button: 'Gửi email',
        mail: `${mail}?subject=${encodeURIComponent('Đề nghị sửa thông tin trên trang CaramOS')}`,
      },
    },
    en: {
      seo: {
        title: 'Contact CaramOS',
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
