// The words around the guide "Khi máy chưa nhận được CaramOS mới" (/huong-dan/cap-nhat/, /en/guide/updates/; page
// 'guide'). The guide itself is Markdown: src/guides/update.vi.md and update.en.md, read by src/guides.js. The Update
// Center, answers to tickets and the notices on people's computers name its sections by number, so the numbers stay.
export const guideCopy = {
  vi: {
    seo: {
      title: 'Khi máy chưa nhận được CaramOS mới, cách tự xử lý',
      description: 'Trung tâm cập nhật không thấy bản mới, không kiểm tra được, báo ổ đĩa sắp đầy hay ổ hệ thống đóng băng: từng trường hợp và cách làm, kèm hình.',
    },
    navName: 'Khi máy chưa nhận được CaramOS mới',
    title: 'Khi máy chưa nhận được CaramOS mới',
    lead: 'Bình thường bạn không phải làm gì cả: có bản CaramOS mới là máy tự tải về rồi tự cài. Trang này dành cho những máy cần bạn giúp một tay. Mục nào cũng mở đầu bằng thứ bạn nhìn thấy trên màn hình. Bạn tìm mục giống máy mình rồi làm theo.',
    // [text, language]: the way to the other language, at the top, because a notice carries one link for everybody.
    otherLanguage: ['Read this page in English', 'en'],
    toc: 'Trong trang này',
    copy: 'Sao chép',
    copied: 'Đã chép',
    copiedStatus: 'Đã chép vào bộ nhớ tạm.',
  },
  en: {
    seo: {
      title: 'When a computer does not get the new CaramOS',
      description: 'The Update Center finds nothing new, cannot check, or says the disk is full or frozen: what each message means and how to get the new CaramOS version.',
    },
    navName: 'When a computer does not get the new CaramOS',
    title: 'When a computer does not get the new CaramOS',
    lead: 'CaramOS normally updates itself: it downloads a new version and installs it without asking you for anything. This page is for the few computers that need a hand. Every section opens with what you see on the screen, so find the one that looks like yours and follow it.',
    otherLanguage: ['Đọc trang này bằng tiếng Việt', 'vi'],
    toc: 'On this page',
    copy: 'Copy',
    copied: 'Copied',
    copiedStatus: 'Copied to the clipboard.',
  },
};
