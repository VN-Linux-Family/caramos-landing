// The guide "Lên CaramOS 2" (/huong-dan/len-caramos-2/, /en/guide/caramos-2/; page 'upgrade'): before you upgrade,
// what stops an upgrade, the way back, a computer moved by Linux Mint's own tool, a new installation instead. The text
// is Markdown: src/guides/upgrade.vi.md and upgrade.en.md. Its section numbers are named by caramos-upgrade's window
// and by notices (#muc-2 is "what stops an upgrade"), so they stay.
//
// THE SWITCH, as CONVERT in src/convert-content.js:
//   'closed'   no HTML is built, both addresses answer 404, the text is not in the site's script
//   'preview'  built, to look at it: noindex, no link to it anywhere, not in the sitemap
//   'open'     public: in the menu under the update guide, the sitemap and llms.txt
// It opens with the offer (plan-m27/site-report.md, "Ngày mời"), not with the release of 2.0: before that no 1.7
// computer can do what it says. No date stands in the text.
export const UPGRADE = 'closed';

export const upgradePaths = { vi: '/huong-dan/len-caramos-2/', en: '/en/guide/caramos-2/' };

export const upgradeCopy = {
  vi: {
    seo: {
      title: 'Lên CaramOS 2 từ CaramOS 1.7, không cài lại máy',
      description: 'Máy CaramOS 1.7 lên CaramOS 2 thế nào, cần chuẩn bị gì, điều gì làm máy chưa nâng được, và cách quay về CaramOS 1.7.',
    },
    navName: 'Lên CaramOS 2',
    title: 'Lên CaramOS 2',
    lead: 'CaramOS 2 dựa trên Linux Mint 27 và Ubuntu 26.04. Máy đang dùng CaramOS 1.7 lên được mà không phải cài lại: tài liệu, tài khoản và phần mềm vẫn giữ nguyên, máy chạy thử trên một bản sao trước, và có đường quay về.',
    otherLanguage: ['Read this page in English', 'en'],
    toc: 'Trong trang này',
    copy: 'Sao chép',
    copied: 'Đã chép',
    copiedStatus: 'Đã chép vào bộ nhớ tạm.',
  },
  en: {
    seo: {
      title: 'Upgrading from CaramOS 1.7 to CaramOS 2 without reinstalling',
      description: 'How a CaramOS 1.7 computer moves to CaramOS 2, what to do first, what can stop it, and how to go back to CaramOS 1.7.',
    },
    navName: 'Upgrading to CaramOS 2',
    title: 'Upgrading to CaramOS 2',
    lead: 'CaramOS 2 is built on Linux Mint 27 and Ubuntu 26.04. A computer on CaramOS 1.7 can move to it without a reinstall: files, accounts and apps stay, everything is tried on a copy first, and there is a way back.',
    otherLanguage: ['Đọc trang này bằng tiếng Việt', 'vi'],
    toc: 'On this page',
    copy: 'Copy',
    copied: 'Copied',
    copiedStatus: 'Copied to the clipboard.',
  },
};
