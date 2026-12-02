// Every page of the site, in one list that both the browser (src/entry-client.jsx) and the prerender
// (scripts/prerender.mjs) read, so a page added here is rendered to HTML and found again when it hydrates.
//
//   page       what App renders ('home', 'education', 'business', 'signing', 'typing', 'contact', 'support', and the
//              pages the home page's details moved to: 'updatesPage', 'windowsPage', 'hardwarePage', 'featuresPage',
//              'faqPage', 'communityPage')
//   lang       'vi' or 'en'
//   path       the URL, always with a trailing slash; dist/<path>/index.html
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
  { page: 'updatesPage', lang: 'vi', path: '/cap-nhat/' },
  { page: 'updatesPage', lang: 'en', path: '/en/updates/' },
  { page: 'windowsPage', lang: 'vi', path: '/tu-windows/' },
  { page: 'windowsPage', lang: 'en', path: '/en/from-windows/' },
  { page: 'hardwarePage', lang: 'vi', path: '/driver-may-in/' },
  { page: 'hardwarePage', lang: 'en', path: '/en/drivers-and-printers/' },
  { page: 'featuresPage', lang: 'vi', path: '/tinh-nang/' },
  { page: 'featuresPage', lang: 'en', path: '/en/features/' },
  { page: 'faqPage', lang: 'vi', path: '/hoi-dap/' },
  { page: 'faqPage', lang: 'en', path: '/en/faq/' },
  { page: 'communityPage', lang: 'vi', path: '/cong-dong/' },
  { page: 'communityPage', lang: 'en', path: '/en/community/' },
  { page: 'contact', lang: 'vi', path: '/lien-he/' },
  { page: 'contact', lang: 'en', path: '/en/contact/' },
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

// The path of a page in a language, or undefined when the site has no such page.
export function pathOf(page, lang) {
  return routes.find((route) => route.page === page && route.lang === lang)?.path;
}
