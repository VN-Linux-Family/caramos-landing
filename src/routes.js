import { posts, newsBase, postPath } from './news.js';
import { CONVERT, convertPaths } from './convert-content.js';
import { UPGRADE, upgradePaths } from './upgrade-content.js';

// Every page of the site, in one list that both the browser (src/entry-client.jsx) and the prerender
// (scripts/prerender.mjs) read, so a page added here is rendered to HTML and found again when it hydrates.
//
//   page       what App renders ('home', 'education', 'business', 'signing', 'typing', 'printing', 'appcenter', 'looks',
//              'drivers', 'helpdesk', 'updates' (these four: src/PartPage.jsx), 'guide' (when a computer does not
//              get the new version), 'convert' (Linux Mint to CaramOS) and 'upgrade' (CaramOS 1.7 to 2; all three:
//              src/GuidePage.jsx), 'contact',
//              'questions', 'changes', 'tour', 'together', 'news', 'article', 'support'). The four in the middle are the
//              FAQ, What's new, Features and Community pages (src/InfoPages.jsx), named so as not to clash with the
//              home page's own copy (copy[lang].faq, .whatsNew, .features, .community).
//   lang       'vi' or 'en'
//   path       the URL, always with a trailing slash; dist/<path>/index.html
//   slug       for 'article', the post (src/news.js): one route per Markdown file in src/news/<lang>/
export const routes = [
  { page: 'home', lang: 'vi', path: '/' },
  { page: 'home', lang: 'en', path: '/en/' },
  { page: 'education', lang: 'vi', path: '/giao-duc/' },
  { page: 'education', lang: 'en', path: '/en/education/' },
  { page: 'business', lang: 'vi', path: '/doanh-nghiep/' },
  { page: 'business', lang: 'en', path: '/en/business/' },
  { page: 'signing', lang: 'vi', path: '/chu-ky-so/' },
  { page: 'signing', lang: 'en', path: '/en/digital-signatures/' },
  { page: 'typing', lang: 'vi', path: '/go-tieng-viet/' },
  { page: 'typing', lang: 'en', path: '/en/vietnamese-typing/' },
  { page: 'printing', lang: 'vi', path: '/may-in/' },
  { page: 'printing', lang: 'en', path: '/en/printers/' },
  { page: 'appcenter', lang: 'vi', path: '/app-center/' },
  { page: 'appcenter', lang: 'en', path: '/en/app-center/' },
  { page: 'looks', lang: 'vi', path: '/caramos-looks/' },
  { page: 'looks', lang: 'en', path: '/en/caramos-looks/' },
  { page: 'drivers', lang: 'vi', path: '/kiem-tra-driver/' },
  { page: 'drivers', lang: 'en', path: '/en/driver-check/' },
  { page: 'helpdesk', lang: 'vi', path: '/gop-y-ho-tro/' },
  { page: 'helpdesk', lang: 'en', path: '/en/feedback-help/' },
  { page: 'updates', lang: 'vi', path: '/cap-nhat/' },
  { page: 'updates', lang: 'en', path: '/en/updates/' },
  { page: 'guide', lang: 'vi', path: '/huong-dan/cap-nhat/' },
  { page: 'guide', lang: 'en', path: '/en/guide/updates/' },
  // Closed until the package is out: the switch is in src/convert-content.js.
  ...(CONVERT === 'closed' ? [] : ['vi', 'en'].map((lang) => ({ page: 'convert', lang, path: convertPaths[lang] }))),
  // Closed until the offer to 1.7 computers: the switch is in src/upgrade-content.js.
  ...(UPGRADE === 'closed' ? [] : ['vi', 'en'].map((lang) => ({ page: 'upgrade', lang, path: upgradePaths[lang] }))),
  { page: 'contact', lang: 'vi', path: '/lien-he/' },
  { page: 'contact', lang: 'en', path: '/en/contact/' },
  { page: 'questions', lang: 'vi', path: '/hoi-dap/' },
  { page: 'questions', lang: 'en', path: '/en/faq/' },
  { page: 'changes', lang: 'vi', path: '/co-gi-moi/' },
  { page: 'changes', lang: 'en', path: '/en/whats-new/' },
  { page: 'tour', lang: 'vi', path: '/tinh-nang/' },
  { page: 'tour', lang: 'en', path: '/en/features/' },
  { page: 'together', lang: 'vi', path: '/cong-dong/' },
  { page: 'together', lang: 'en', path: '/en/community/' },
  { page: 'news', lang: 'vi', path: newsBase.vi },
  { page: 'news', lang: 'en', path: newsBase.en },
  ...posts.map((post) => ({ page: 'article', lang: post.lang, path: postPath(post), slug: post.slug })),
  { page: 'support', lang: 'vi', path: '/support/' },
];

// The page for a URL path. '/giao-duc' and '/giao-duc/index.html' count as '/giao-duc/'. Paths the list does not
// know only reach the app in local previews (Cloudflare Pages answers them with 404.html): they get the home page
// of their language.
export function routeOf(pathname) {
  const path = `${pathname.replace(/index\.html$/, '').replace(/\/+$/, '')}/`;
  return routes.find((route) => route.path === path)
    || routes.find((route) => route.page === 'home' && route.lang === (/^\/en\//.test(path) ? 'en' : 'vi'));
}

// The path of a page in a language, or undefined when the site has no such page. A post ('article') also needs
// its slug.
export function pathOf(page, lang, slug) {
  return routes.find((route) => route.page === page && route.lang === lang && route.slug === slug)?.path;
}
