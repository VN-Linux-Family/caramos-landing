// Renders every page to HTML after `vite build`, so search engines, AI crawlers and link previews read the content
// without running JavaScript. The browser then hydrates the same markup (src/entry-client.jsx). The pages are the
// ones in src/routes.js, which the browser reads too:
//
//   /                 Vietnamese home      dist/index.html
//   /en/              English home         dist/en/index.html
//   /giao-duc/        schools (vi)         dist/giao-duc/index.html
//   /en/education/    schools (en)         dist/en/education/index.html
//   /doanh-nghiep/    companies (vi)       dist/doanh-nghiep/index.html
//   /en/business/     companies (en)       dist/en/business/index.html
//   /chu-ky-so/       digital signatures   dist/chu-ky-so/index.html
//   /en/digital-signatures/  (en)          dist/en/digital-signatures/index.html
//   /go-tieng-viet/   Vietnamese typing    dist/go-tieng-viet/index.html
//   /en/vietnamese-typing/   (en)          dist/en/vietnamese-typing/index.html
//   /cap-nhat/        updates (vi)         dist/cap-nhat/index.html          (the pages the home page's details
//   /en/updates/      updates (en)                                            moved to, 2/12/2026)
//   /tu-windows/      from Windows (vi)    /en/from-windows/
//   /driver-may-in/   drivers, printers    /en/drivers-and-printers/
//   /tinh-nang/       features (vi)        /en/features/
//   /hoi-dap/         FAQ (vi)             /en/faq/
//   /cong-dong/       community (vi)       /en/community/
//   /lien-he/         contact (vi)         dist/lien-he/index.html
//   /en/contact/      contact (en)         dist/en/contact/index.html
//   /support/         donation page        dist/support/index.html
//
// It also writes dist/404.html (Cloudflare Pages then answers unknown paths with a real 404), dist/sitemap.xml and
// dist/llms.txt.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const server = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href);
const {
  render, copy, VERSION, links, SITE, RELEASE_DATE, shots, heroShot, srcSetOf, routes, pathOf, diagrams, diagramWarnings,
  HOME_FAQ,
} = server;

// A line that no longer fits its box in a diagram (src/diagrams.js) is worth a look before deploying.
for (const [name, diagram] of Object.entries(diagrams)) {
  for (const warning of diagramWarnings(name, diagram)) console.warn(`warning: diagram ${warning}`);
}

// The stylesheet (about 6 KB compressed) goes inline, so the first paint waits for no other request.
const builtTemplate = readFileSync(join(dist, 'index.html'), 'utf8');
const cssLink = builtTemplate.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (!cssLink) throw new Error('no stylesheet link in dist/index.html');
const css = readFileSync(join(dist, cssLink[1]), 'utf8');
const template = builtTemplate.replace(cssLink[0], () => `<style>${css}</style>`);
const today = new Date().toISOString().slice(0, 10);
// The link preview of every page. It names the version, so each release draws a new one under a new name
// (/assets is cached for a year); its description is copy[lang].seo.ogAlt.
const ogImage = `${SITE}/assets/og-caramos-1.5.2.jpg`;
const org = {
  '@type': 'Organization',
  '@id': 'https://vietnamlinuxfamily.net/#organization',
  name: 'Vietnam Linux Family',
  alternateName: 'VNLF',
  url: 'https://vietnamlinuxfamily.net/',
  email: links.contactEmail,
  areaServed: { '@type': 'Country', name: 'Vietnam' },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: links.contactEmail,
    availableLanguage: ['vi', 'en'],
  },
  sameAs: [links.org, links.facebook, links.telegram, links.discord],
};

// What each page answers, in the words people search with (2026-11-28: "Linux cho người Việt", "Linux cho doanh
// nghiệp", "Linux cho trường học"). One owning page per group, so the pages do not compete with each other. They go
// into the pages' JSON-LD `keywords`; the visible copy (src/content.js) carries the same words in its titles.
const keywordsOf = {
  home: {
    vi: ['Linux cho người Việt', 'hệ điều hành Linux tiếng Việt', 'Linux tiếng Việt', 'hệ điều hành miễn phí',
      'thay thế Windows', 'Linux Mint tiếng Việt', 'Zalo trên Linux', 'máy tính cũ'],
    en: ['Linux for Vietnamese users', 'Vietnamese Linux distribution', 'free operating system', 'Windows alternative',
      'Linux Mint', 'Zalo on Linux'],
  },
  education: {
    vi: ['Linux cho trường học', 'Linux cho giáo dục', 'phòng máy Tin học', 'quản lý phòng máy',
      'phần mềm học tập miễn phí', 'máy tính cũ cho trường học', 'Veyon', 'Epoptes'],
    en: ['Linux for schools', 'Linux for education', 'school computer lab', 'computer lab management',
      'free learning apps', 'Veyon', 'Epoptes'],
  },
  business: {
    vi: ['Linux cho doanh nghiệp', 'hệ điều hành miễn phí cho doanh nghiệp', 'phần mềm hợp pháp',
      'thay Windows không bản quyền', 'quản lý máy tính văn phòng', 'kiểm kê máy tính', 'hỗ trợ từ xa',
      'bộ văn phòng miễn phí'],
    en: ['Linux for business', 'Linux for companies in Vietnam', 'free operating system for companies',
      'office computer management', 'IT asset inventory', 'remote support', 'free office suite'],
  },
  signing: {
    vi: ['chữ ký số trên Linux', 'USB token trên Linux', 'ký PDF trên Linux', 'kiểm tra chữ ký số PDF', 'ký số Ubuntu',
      'ký số Linux Mint', 'kê khai thuế trên Linux'],
    en: ['digital signatures on Linux', 'USB token on Linux', 'sign PDF on Linux', 'check PDF signatures',
      'Vietnamese digital signature'],
  },
  typing: {
    vi: ['gõ tiếng Việt trên Linux', 'bộ gõ tiếng Việt cho Linux', 'Unikey cho Linux', 'gõ tiếng Việt Ubuntu',
      'gõ tiếng Việt Linux Mint', 'bộ gõ Lotus', 'fcitx5 Lotus', 'Telex', 'VNI', 'Chuyển mã sang Unicode'],
    en: ['Vietnamese typing on Linux', 'Vietnamese input method for Linux', 'Unikey for Linux', 'Vietnamese typing Ubuntu',
      'fcitx5 Lotus', 'Telex', 'VNI'],
  },
  contact: {
    vi: ['liên hệ CaramOS', 'Vietnam Linux Family', 'cộng đồng Linux Việt Nam'],
    en: ['contact CaramOS', 'Vietnam Linux Family', 'Vietnamese Linux community'],
  },
  updatesPage: {
    vi: ['cập nhật CaramOS', 'nâng cấp CaramOS', 'tự động cập nhật Linux', 'nâng cấp không cài lại', 'CaramOS có gì mới',
      'Trung tâm cập nhật'],
    en: ['CaramOS updates', 'upgrade CaramOS', 'automatic updates on Linux', 'upgrade without reinstalling',
      'CaramOS release notes'],
  },
  windowsPage: {
    vi: ['chuyển từ Windows sang Linux', 'chuyển dữ liệu từ Windows', 'thay thế Windows', 'Windows 10 hết hỗ trợ',
      'văn bản .VnTime', 'chuyển mã sang Unicode', 'phông Carlito'],
    en: ['move from Windows to Linux', 'Windows data transfer', 'Windows alternative', 'Windows 10 end of support',
      '.VnTime documents', 'convert to Unicode'],
  },
  hardwarePage: {
    vi: ['cài driver trên Linux', 'Kiểm tra driver', 'driver NVIDIA Linux', 'Wi-Fi Broadcom Linux',
      'máy in Canon trên Linux', 'driver Canon LBP2900 Linux', 'Canon CAPT'],
    en: ['drivers on Linux', 'Driver Check', 'NVIDIA driver Linux', 'Broadcom Wi-Fi Linux', 'Canon printer on Linux',
      'Canon LBP2900 Linux driver', 'Canon CAPT'],
  },
  featuresPage: {
    vi: ['tính năng CaramOS', 'App Center', 'cài Zalo trên Linux', 'Control Center', 'lịch âm trên Linux',
      'Góp ý và hỗ trợ', 'thanh tác vụ như Windows'],
    en: ['CaramOS features', 'App Center', 'Zalo on Linux', 'Control Center', 'lunar calendar on Linux',
      'Feedback and Help', 'taskbar like Windows'],
  },
  faqPage: {
    vi: ['câu hỏi thường gặp CaramOS', 'hỏi đáp Linux', 'Linux có mất phí không', 'máy yếu dùng Linux',
      'Linux có cài được Zalo không', 'Linux dùng Word Excel'],
    en: ['CaramOS FAQ', 'Linux questions', 'is Linux free', 'Linux on old computers', 'Zalo on Linux',
      'Word and Excel on Linux'],
  },
  communityPage: {
    vi: ['cộng đồng CaramOS', 'Vietnam Linux Family', 'cộng đồng Linux Việt Nam', 'mã nguồn CaramOS', 'đóng góp CaramOS'],
    en: ['CaramOS community', 'Vietnam Linux Family', 'Vietnamese Linux community', 'CaramOS source code',
      'contribute to CaramOS'],
  },
};
const keywords = (page, lang) => keywordsOf[page][lang].join(', ');

// The visible questions of a page, as FAQPage. Google stopped showing FAQ rich results in 2026; other search
// engines and AI assistants still read the markup.
const faqNode = (url, inLanguage, items) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  inLanguage,
  isPartOf: { '@id': `${url}#webpage` },
  mainEntity: items.map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

// Head tags and JSON-LD are read by machines: no word joiners from typeset (src/content.js) in them.
const escape = (text) => String(text).replace(/\u2060/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// JSON inside <script> must not be able to close the element.
const jsonLd = (data) => JSON.stringify(data, null, 2).replace(/\u2060/g, '').replace(/</g, '\\u003c');

function landingGraph(lang, url) {
  const t = copy[lang];
  const inLanguage = lang === 'vi' ? 'vi-VN' : 'en-US';
  const software = `${SITE}/#software`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: `${SITE}/`,
        name: 'CaramOS',
        inLanguage: ['vi-VN', 'en-US'],
        publisher: { '@id': org['@id'] },
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: t.seo.title,
        description: t.seo.description,
        inLanguage,
        isPartOf: { '@id': `${SITE}/#website` },
        about: { '@id': software },
        keywords: keywords('home', lang),
        primaryImageOfPage: ogImage,
        dateModified: today,
      },
      {
        '@type': 'SoftwareApplication',
        '@id': software,
        name: 'CaramOS',
        alternateName: 'CaramOS Linux',
        description: t.seo.description,
        applicationCategory: 'OperatingSystem',
        applicationSubCategory: lang === 'vi' ? 'Bản phân phối Linux dựa trên Linux Mint' : 'Linux distribution based on Linux Mint',
        operatingSystem: 'Linux',
        countriesSupported: 'VN',
        keywords: keywords('home', lang),
        featureList: t.features.map((feature) => feature.title),
        softwareVersion: VERSION,
        datePublished: RELEASE_DATE,
        releaseNotes: links.release,
        license: 'https://www.gnu.org/licenses/gpl-3.0.html',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'VND' },
        downloadUrl: [links.isoCinnamon, links.isoXfce],
        memoryRequirements: lang === 'vi' ? '2 GB RAM (bản Xfce), khuyên dùng 4 GB' : '2 GB of RAM (Xfce edition), 4 GB recommended',
        storageRequirements: lang === 'vi' ? 'Ổ đĩa trống từ 20 GB' : '20 GB of free disk space',
        image: ogImage,
        screenshot: [`${SITE}${heroShot}`, `${SITE}${shots}/xfce-desktop-150.webp`],
        inLanguage: ['vi-VN', 'en-US'],
        publisher: { '@id': org['@id'] },
        author: { '@id': org['@id'] },
        hasPart: [
          { '@type': 'SoftwareApplication', name: 'CaramOS Cinnamon', softwareVersion: VERSION, operatingSystem: 'Linux', applicationCategory: 'OperatingSystem', downloadUrl: links.isoCinnamon, fileSize: '2.9 GB', memoryRequirements: '4 GB RAM' },
          { '@type': 'SoftwareApplication', name: 'CaramOS Xfce', softwareVersion: VERSION, operatingSystem: 'Linux', applicationCategory: 'OperatingSystem', downloadUrl: links.isoXfce, fileSize: '2.7 GB', memoryRequirements: '2 GB RAM' },
        ],
      },
      {
        '@type': 'SoftwareSourceCode',
        '@id': `${SITE}/#source`,
        name: 'CaramOS',
        codeRepository: links.repo,
        license: 'https://www.gnu.org/licenses/gpl-3.0.html',
        targetProduct: { '@id': software },
      },
      // The home page shows a short list of questions (Showcase.jsx HOME_FAQ); the FAQ page has them all.
      faqNode(url, inLanguage, HOME_FAQ.map((index) => t.faq.items[index])),
    ],
  };
}

// The Education, Business, Digital signatures and Contact pages: a WebPage (ContactPage for Contact) in the same
// graph as the home page, with its audience (Education and Business), its questions as FAQPage (where it has
// questions) and a breadcrumb back home. The Business page also describes CaramOS Doanh nghiệp itself;
// the Education page names the two classroom tools it sets up (Veyon, Epoptes).
function pageGraph(lang, url, page) {
  const t = copy[lang];
  const p = t[page];
  const home = `${SITE}${pathOf('home', lang)}`;
  const inLanguage = lang === 'vi' ? 'vi-VN' : 'en-US';
  const businessApp = `${SITE}/doanh-nghiep/#software`;
  // CaramOS's own signing app, the first block of the Digital signatures page (#ky-so-caramos).
  const signingApp = `${SITE}/chu-ky-so/#ky-so-caramos`;
  const signingExtra = page === 'signing'
    ? [{
      '@type': 'SoftwareApplication',
      '@id': signingApp,
      name: 'Ký số CaramOS',
      alternateName: 'CaramOS Digital Signatures',
      description: lang === 'vi'
        ? 'Hai công cụ của CaramOS: kiểm tra chữ ký số trong file PDF, và ký file PDF bằng USB token. Phần ký mới thử với token giả lập, chưa thử với token thật.'
        : 'Two CaramOS tools: check the digital signatures in PDF files, and sign PDF files with a USB token. Signing tried with a software token so far, not with a real token.',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'CaramOS (Linux)',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'VND' },
      featureList: lang === 'vi' ? ['Kiểm tra chữ ký PDF', 'Ký PDF bằng USB token'] : ['Check PDF signatures', 'Sign PDF files with a USB token'],
      license: 'https://www.gnu.org/licenses/gpl-3.0.html',
      url: `${urlOf('signing', lang)}#ky-so-caramos`,
      inLanguage: ['vi-VN', 'en-US'],
      isPartOf: { '@id': `${SITE}/#software` },
      publisher: { '@id': org['@id'] },
    }]
    : [];
  const extra = page === 'business'
    ? [{
      '@type': 'SoftwareApplication',
      '@id': businessApp,
      name: lang === 'vi' ? 'CaramOS Doanh nghiệp' : 'CaramOS Business',
      description: p.seo.description,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'CaramOS (Linux)',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'VND' },
      featureList: p.settings.rows.map(([name]) => name),
      inLanguage: ['vi-VN', 'en-US'],
      isPartOf: { '@id': `${SITE}/#software` },
      publisher: { '@id': org['@id'] },
    }]
    : [];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: `${SITE}/`,
        name: 'CaramOS',
        inLanguage: ['vi-VN', 'en-US'],
        publisher: { '@id': org['@id'] },
      },
      {
        '@type': page === 'contact' ? 'ContactPage' : 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: p.seo.title,
        description: p.seo.description,
        inLanguage,
        isPartOf: { '@id': `${SITE}/#website` },
        about: page === 'business' ? [{ '@id': businessApp }, { '@id': `${SITE}/#software` }]
          : page === 'signing' ? [{ '@id': signingApp }, { '@id': `${SITE}/#software` }] : { '@id': `${SITE}/#software` },
        audience: page === 'education' ? { '@type': 'EducationalAudience', educationalRole: 'teacher' }
          : page === 'business' ? { '@type': 'BusinessAudience' } : undefined,
        ...(page === 'education' ? {
          mentions: [
            { '@type': 'SoftwareApplication', name: 'Veyon', url: 'https://veyon.io/', applicationCategory: 'EducationalApplication' },
            { '@type': 'SoftwareApplication', name: 'Epoptes', url: 'https://epoptes.org/', applicationCategory: 'EducationalApplication' },
          ],
        } : {}),
        ...(page === 'typing' ? {
          mentions: [
            { '@type': 'SoftwareApplication', name: 'Lotus (fcitx5-lotus)', url: 'https://github.com/LotusInputMethod/fcitx5-lotus', operatingSystem: 'Linux', license: 'https://www.gnu.org/licenses/gpl-3.0.html' },
            { '@type': 'SoftwareApplication', name: 'fcitx5-unikey', url: 'https://github.com/fcitx/fcitx5-unikey', operatingSystem: 'Linux' },
            { '@type': 'SoftwareApplication', name: 'ibus-unikey', operatingSystem: 'Linux' },
            { '@type': 'SoftwareApplication', name: 'IBus Bamboo', url: 'https://github.com/BambooEngine/ibus-bamboo', operatingSystem: 'Linux' },
          ],
        } : {}),
        keywords: keywords(page, lang),
        breadcrumb: { '@id': `${url}#breadcrumb` },
        primaryImageOfPage: ogImage,
        dateModified: today,
      },
      ...extra,
      ...signingExtra,
      ...(page === 'faqPage' ? [faqNode(url, inLanguage, t.faq.items)] : p.faq ? [faqNode(url, inLanguage, p.faq.items)] : []),
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'CaramOS', item: home },
          { '@type': 'ListItem', position: 2, name: p.navName || t.menu.find(([, href]) => href === pathOf(page, lang))[0], item: url },
        ],
      },
    ],
  };
}

function headFor(page) {
  const tags = [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}" />`,
    `<meta http-equiv="content-language" content="${page.lang}" />`,
    // Let search engines show a large picture and a full-length snippet of the page.
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<link rel="canonical" href="${page.url}" />`,
  ];
  if (page.alternates) {
    for (const [hreflang, href] of page.alternates) tags.push(`<link rel="alternate" hreflang="${hreflang}" href="${href}" />`);
  }
  tags.push(
    `<meta property="og:site_name" content="CaramOS" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${page.url}" />`,
    `<meta property="og:title" content="${escape(page.title)}" />`,
    `<meta property="og:description" content="${escape(page.description)}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(page.ogAlt)}" />`,
    `<meta property="og:locale" content="${page.lang === 'vi' ? 'vi_VN' : 'en_US'}" />`,
    `<meta property="og:locale:alternate" content="${page.lang === 'vi' ? 'en_US' : 'vi_VN'}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(page.title)}" />`,
    `<meta name="twitter:description" content="${escape(page.description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<meta name="twitter:image:alt" content="${escape(page.ogAlt)}" />`,
  );
  for (const href of page.preload || []) tags.push(href);
  if (page.graph) tags.push(`<script type="application/ld+json">\n${jsonLd(page.graph)}\n</script>`);
  return tags.map((tag) => `    ${tag}`).join('\n');
}

function build(page) {
  const head = headFor(page);
  let html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${page.lang}">`)
    .replace(/<!--head-start-->[\s\S]*?<!--head-end-->/, head.trimStart())
    .replace('<!--app-->', page.body);
  if (html.includes('<!--app-->') || html.includes('head-start')) throw new Error(`template markers left in ${page.file}`);
  const out = join(dist, page.file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log(`prerendered ${page.file} (${(html.length / 1024).toFixed(0)} KB)`);
}

// The fonts and the screenshot of the first viewport, so the headline and the picture arrive first.
const fontPreload = (weight, subset) => `<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/be-vietnam-pro-v12-${weight}-${subset}.woff2" crossorigin />`;
const heroPreload = [
  fontPreload(800, 'latin'),
  fontPreload(800, 'vietnamese'),
  fontPreload(400, 'latin'),
  fontPreload(400, 'vietnamese'),
  `<link rel="preload" as="image" type="image/webp" href="${heroShot}" imagesrcset="${srcSetOf(heroShot)}" imagesizes="(max-width: 960px) 100vw, 60vw" fetchpriority="high" />`,
];

// The Education page's first screen is the Computer Lab screenshot; the Business page's is the admin's Overview.
const fontsPreload = heroPreload.slice(0, 4);
const imagePreload = (src) => `<link rel="preload" as="image" type="image/webp" href="${src}" fetchpriority="high" />`;
const pagePreload = {
  education: [...fontsPreload, imagePreload(`${shots}/lab-veyon-140.webp`)],
  business: [...fontsPreload, imagePreload(`${shots}/business-overview-030.webp`)],
  signing: [...fontsPreload, imagePreload(copy.vi.signing.hero.image[0])],
  typing: [...fontsPreload, imagePreload(copy.vi.typing.hero.image[0])],
  contact: fontsPreload,
  updatesPage: fontsPreload,
  windowsPage: fontsPreload,
  hardwarePage: fontsPreload,
  featuresPage: fontsPreload,
  faqPage: fontsPreload,
  communityPage: fontsPreload,
};

const urlOf = (page, lang) => `${SITE}${pathOf(page, lang)}`;
// hreflang: each page and its translation, with the Vietnamese one as the default.
const alternatesOf = (page) => [['vi', urlOf(page, 'vi')], ['en', urlOf(page, 'en')], ['x-default', urlOf(page, 'vi')]];

for (const { page, lang, path } of routes) {
  const t = copy[lang];
  const url = `${SITE}${path}`;
  const file = `${path.slice(1)}index.html`;
  if (page === 'home') {
    build({
      lang, file, url,
      alternates: alternatesOf('home'),
      title: t.seo.title,
      description: t.seo.description,
      ogAlt: t.seo.ogAlt,
      preload: heroPreload,
      graph: landingGraph(lang, url),
      body: render(page, lang),
    });
  } else if (page === 'support') {
    build({
      lang, file, url,
      title: 'Ủng hộ CaramOS, Linux cho người Việt | Vietnam Linux Family',
      description: 'Ủng hộ CaramOS qua MoMo, PayPal, Ko-fi, Buy Me a Coffee hoặc USDT TRC20, để dự án Linux cho người Việt sống lâu dài.',
      ogAlt: copy.vi.seo.ogAlt,
      body: render(page, lang),
    });
  } else {
    const { seo } = t[page];
    build({
      lang, file, url,
      alternates: alternatesOf(page),
      title: seo.title,
      description: seo.description,
      // Every page shows the same link preview (ogImage), so its description is the home page's.
      ogAlt: t.seo.ogAlt,
      preload: pagePreload[page],
      graph: pageGraph(lang, url, page),
      body: render(page, lang),
    });
  }
}

// A real 404: without this file Cloudflare Pages would answer every unknown path with the home page.
writeFileSync(join(dist, '404.html'), `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>Không tìm thấy trang | CaramOS</title>
    <link rel="icon" href="/assets/CaramOS_logo.png" />
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff; color: #15291d; font: 17px/1.6 system-ui, sans-serif; }
      main { max-width: 34rem; padding: 2rem; }
      h1 { margin: 0 0 .5rem; font-size: 2rem; line-height: 1.15; }
      a { color: #1f5135; text-underline-offset: 3px; }
    </style>
  </head>
  <body>
    <main>
      <h1>Không tìm thấy trang này</h1>
      <p>Đường dẫn có thể đã đổi. Mời bạn về <a href="/">trang chủ CaramOS</a> hoặc <a href="/#download">tải CaramOS ${VERSION}</a>.</p>
      <p lang="en">This page does not exist. Go to the <a href="/en/">CaramOS home page</a>.</p>
    </main>
  </body>
</html>
`);

const urlEntry = (loc, alternatesForUrl) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
${(alternatesForUrl || []).map(([hreflang, href]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`).join('\n')}
  </url>`.replace(/\n\n/g, '\n');
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['home', 'updatesPage', 'windowsPage', 'hardwarePage', 'featuresPage', 'faqPage', 'communityPage', 'education', 'business', 'signing', 'typing', 'contact'].flatMap((page) => ['vi', 'en'].map((lang) => urlEntry(urlOf(page, lang), alternatesOf(page)))).join('\n')}
${urlEntry(`${SITE}/wallpapers/`)}
${urlEntry(`${SITE}/support/`)}
</urlset>
`);

// A plain-text summary for AI assistants that read /llms.txt (llmstxt.org); the same facts as the page.
const vi = copy.vi;
const en = copy.en;
const news = en.whatsNew;
// Keys and commands on the typing page are written {{like this}} (src/typing-content.js); plain text drops the marks.
const plain = (text) => text.replace(/\{\{|\}\}/g, '');
const llms = `# CaramOS

> ${en.faq.items[0][1]}

- Version: ${VERSION}, released ${RELEASE_DATE}. Website: ${SITE}/ (Vietnamese), ${SITE}/en/ (English).
- For schools: ${urlOf('education', 'en')}. For companies: ${urlOf('business', 'en')}.
- Updates and release notes: ${urlOf('updatesPage', 'en')}. Moving from Windows: ${urlOf('windowsPage', 'en')}. Drivers and printers: ${urlOf('hardwarePage', 'en')}. Features: ${urlOf('featuresPage', 'en')}. FAQ: ${urlOf('faqPage', 'en')}. Community: ${urlOf('communityPage', 'en')}. Vietnamese versions: ${['updatesPage', 'windowsPage', 'hardwarePage', 'featuresPage', 'faqPage', 'communityPage'].map((page) => urlOf(page, 'vi')).join(', ')}.
- Download the Cinnamon edition (2.9 GB, computers with 4 GB of RAM or more): ${links.isoCinnamon}
- Download the Xfce edition (2.7 GB, 2 GB computers and school labs): ${links.isoXfce}
- Checksums: ${links.checksums} and ${links.checksumsXfce}
- Release notes: ${links.release}
- Source code (GPL-3.0): ${links.repo}
- Community: ${links.facebook}, ${links.telegram}, ${links.discord}

## Linux cho người Việt (Linux for Vietnamese users)

${vi.seo.description}

${en.seo.description}

## ${news.title}

${news.lead}

${news.blocks.map((block) => `### ${block.title}\n\n${block.lead}\n\n${block.points.map((point) => `- ${point}`).join('\n')}`).join('\n\n')}

### ${news.moreTitle}

${news.more.map(([title, text]) => `- **${title}.** ${text}`).join('\n')}

## Linux for schools: CaramOS in school computer labs (Linux cho trường học)

${urlOf('education', 'en')} (English), ${urlOf('education', 'vi')} (Vietnamese). ${en.education.seo.description}

${vi.education.seo.description}

${en.education.lab.lead}

${[en.education.oldPcs, en.education.textbook].map((block) => `${block.lead}`).join('\n\n')}

Learning apps in the App Center's "Computer skills for children" and "Programming, maths, science and lessons" steps: ${en.education.apps.groups.flatMap(([, apps]) => apps.map(([name, text]) => `${name} (${text.charAt(0).toLowerCase()}${text.slice(1)})`)).join('; ')}.

### ${en.education.faq.title}

${en.education.faq.items.map(([question, answer]) => `- **${question}** ${answer}`).join('\n')}

### ${vi.education.faq.title}

${vi.education.faq.items.map(([question, answer]) => `- **${question}** ${answer}`).join('\n')}

## Linux for companies: CaramOS Business (Linux cho doanh nghiệp)

${urlOf('business', 'en')} (English), ${urlOf('business', 'vi')} (Vietnamese). ${en.business.hero.status.join(' ')}

${vi.business.seo.description}

${en.business.hero.lead} Every feature is off until the admin turns it on, for the whole company or one department. It is free.

${en.business.settings.rows.map(([name, text]) => `- ${name}: ${text}`).join('\n')}

${en.business.privacy.title}: ${en.business.privacy.lead} Never: ${en.business.privacy.never.join(', ').toLowerCase()}. ${en.business.privacy.law}

### ${en.business.faq.title}

${en.business.faq.items.map(([question, answer]) => `- **${question}** ${answer}`).join('\n')}

### ${vi.business.faq.title}

${vi.business.faq.items.map(([question, answer]) => `- **${question}** ${answer}`).join('\n')}

Feedback and feature requests: ${links.contactEmail}.

## Digital signatures on Linux and CaramOS (Chữ ký số trên Linux)

${urlOf('signing', 'en')} (English), ${urlOf('signing', 'vi')} (Vietnamese). ${en.signing.seo.description}

${en.signing.today.answer}

${en.signing.today.rows.map(([task, text, checked]) => `- ${task}: ${text} Checked: ${checked}`).join('\n')}

The App Center's "Chữ ký số" (Digital signatures) step: ${en.signing.apps.items.map((app) => `${app.name} (${app.maker.charAt(0).toLowerCase()}${app.maker.slice(1)})`).join('; ')}. ${en.signing.apps.disclaimer[0]}

## Vietnamese typing on Linux and CaramOS (Gõ tiếng Việt trên Linux)

${urlOf('typing', 'en')} (English), ${urlOf('typing', 'vi')} (Vietnamese). ${en.typing.seo.description}

${en.typing.hero.lead}

${plain([...en.typing.caramos.steps.map(([title, text]) => `- ${title}: ${text}`), ...en.typing.caramos.also.map((item) => `- ${item}`)].join('\n'))}

Typing styles of Lotus: ${plain(en.typing.change.rows.map(([style, text]) => `${style} (${text.charAt(0).toLowerCase()}${text.slice(1).replace(/\.$/, '')})`).join('; '))}. ${en.typing.change.charset}

Input methods on other distributions: ${en.typing.others.rows.map(([name, base, source, note]) => `${name}, on ${base}, from ${source.charAt(0).toLowerCase()}${source.slice(1)}: ${note}`).join(' ')}

What does not work yet: ${en.typing.limits.items.join(' ')}

### ${en.typing.faq.title}

${en.typing.faq.items.map(([question, answer]) => `- **${question}** ${answer}`).join('\n')}

### ${vi.typing.faq.title}

${vi.typing.faq.items.map(([question, answer]) => `- **${question}** ${answer}`).join('\n')}

## Contact

${urlOf('contact', 'en')} (English), ${urlOf('contact', 'vi')} (Vietnamese).

${en.contact.channels.map(([, name, shown, text]) => `- ${name}: ${shown}. ${text}`).join('\n')}

## Frequently asked questions

${en.faq.items.map(([question, answer]) => `### ${question}\n\n${answer}`).join('\n\n')}

## Câu hỏi thường gặp (tiếng Việt)

${vi.faq.items.map(([question, answer]) => `### ${question}\n\n${answer}`).join('\n\n')}
`;
// Plain text: without the word joiners that keep number ranges whole on the page (typeset in src/content.js).
writeFileSync(join(dist, 'llms.txt'), llms.replace(/\u2060/g, ''));
console.log('wrote 404.html, sitemap.xml, llms.txt');
