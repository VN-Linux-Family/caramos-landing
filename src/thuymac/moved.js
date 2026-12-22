// Old links into the one-page home (README, GitHub release notes, posts on unikorn, bookmarks) point at sections that
// now live on their own pages or under another id. movedHash gives where such a hash goes now: '#id' on the home
// page, or a path (with its hash, when the section kept one) on another page; null when the home page has no
// answer, so the reader stays at the top. ThuyMacHome only asks for hashes the page does not have.
const PAGES = {
  vi: { changes: '/co-gi-moi/', tour: '/tinh-nang/', together: '/cong-dong/', typing: '/go-tieng-viet/', printing: '/may-in/', education: '/giao-duc/', business: '/doanh-nghiep/', news: '/tin-tuc/' },
  en: { changes: '/en/whats-new/', tour: '/en/features/', together: '/en/community/', typing: '/en/vietnamese-typing/', printing: '/en/printers/', education: '/en/education/', business: '/en/business/', news: '/en/news/' },
};
// The ids the Tính năng page keeps from the old home page.
const ON_TOUR = new Set(['compare', 'extras', 'feature-control-center', 'feature-island-dock', 'feature-look', 'feature-windows-transfer']);
const RULES = [
  // the numbered steps the home page had until 1.6.0
  [/^(cach-hoat-dong|journey-title)$/, () => '#giao-dien'],
  [/^buoc-01$/, () => '#download'], [/^buoc-02$/, () => '#go-tieng-viet'], [/^buoc-03$/, () => '#may-in'],
  [/^buoc-04$/, () => '#app-center'], [/^buoc-05$/, () => '#cap-nhat'], [/^(buoc-06|khep-vong)$/, () => '#ho-tro'],
  [/^cong-ty-truong-hoc$/, () => '#doanh-nghiep'],
  [/^(release-notes|whats-new(-.+)?|v\d+(\.\d+)+|feature-(auto-update|lunar|windows-documents))$/, (p, id) => `${p.changes}#${id}`],
  [/^features-(compare|extras)$/, (p, id) => `${p.tour}#${id.slice('features-'.length)}`],
  [/^(compare|extras|features(-.+)?|feature-.+)$/, (p, id) => (ON_TOUR.has(id) ? `${p.tour}#${id}` : p.tour)],
  [/^(editions(-title)?|cinnamon|xfce)$/, () => '#download'],
  [/^(support|donate|backing-title)$/, () => '#ung-ho'],
  [/^ota(-title)?$/, () => '#hoi-5'],
  [/^printers-usb$/, (p) => `${p.printing}#canon-cam-usb`],
  [/^printers-network$/, (p) => `${p.printing}#canon-qua-mang`],
  [/^printers(-.+)?$/, (p) => p.printing],
  [/^go-tieng-viet(-title)?$/, (p) => p.typing],
  [/^(school|orgs-edu(-title)?|orgs-tab-edu)$/, (p) => p.education],
  [/^(business|orgs-biz(-title)?|orgs-tab-biz)$/, (p) => p.business],
  [/^news(-home-title)?$/, (p) => p.news],
  [/^(community(-.+)?|ecosystem|opensource)$/, (p) => p.together],
];

export function movedHash(hash, lang) {
  let id;
  try { id = decodeURIComponent(String(hash).replace(/^#/, '')); } catch { return null; }
  const p = PAGES[lang] || PAGES.vi;
  for (const [re, to] of RULES) if (re.test(id)) return to(p, id);
  return null;
}
