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
//   /may-in/          printers (vi)        dist/may-in/index.html
//   /en/printers/     printers (en)        dist/en/printers/index.html
//   /app-center/      App Center (vi)      dist/app-center/index.html
//   /en/app-center/   App Center (en)      dist/en/app-center/index.html
//   /caramos-looks/   CaramOS Looks        dist/caramos-looks/index.html, dist/en/caramos-looks/index.html
//   /kiem-tra-driver/ Driver Check         dist/kiem-tra-driver/index.html, dist/en/driver-check/index.html
//   /gop-y-ho-tro/    Feedback & Help      dist/gop-y-ho-tro/index.html, dist/en/feedback-help/index.html
//   /cap-nhat/        automatic updates    dist/cap-nhat/index.html, dist/en/updates/index.html
//   /huong-dan/cap-nhat/  when a computer does not get the new version  dist/huong-dan/cap-nhat/index.html,
//                     dist/en/guide/updates/index.html
//   /linux-mint/      from Linux Mint to CaramOS  dist/linux-mint/index.html, dist/en/linux-mint/index.html; only when
//                     src/convert-content.js says so, else both addresses are a 404, and so is the script of its one
//                     line, dist/install-caramos-mint.sh, and its file, dist/caramos-convert_<version>_all.deb
//   /lien-he/         contact (vi)         dist/lien-he/index.html
//   /en/contact/      contact (en)         dist/en/contact/index.html
//   /hoi-dap/         FAQ (vi)             dist/hoi-dap/index.html
//   /en/faq/          FAQ (en)             dist/en/faq/index.html
//   /co-gi-moi/       what's new (vi)      dist/co-gi-moi/index.html
//   /en/whats-new/    what's new (en)      dist/en/whats-new/index.html
//   /tinh-nang/       features (vi)        dist/tinh-nang/index.html
//   /en/features/     features (en)        dist/en/features/index.html
//   /cong-dong/       community (vi)       dist/cong-dong/index.html
//   /en/community/    community (en)       dist/en/community/index.html
//   /support/         donation page        dist/support/index.html
//   /tin-tuc/         news (vi)            dist/tin-tuc/index.html, and one page per post: dist/tin-tuc/<slug>/index.html
//   /en/news/         news (en)            dist/en/news/index.html, dist/en/news/<slug>/index.html
//
// It also writes dist/404.html (Cloudflare Pages then answers unknown paths with a real 404), dist/sitemap.xml,
// dist/llms.txt and the news feeds dist/tin-tuc/rss.xml and dist/en/news/rss.xml.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const server = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href);
const {
  render, copy, menuLinks, VERSION, links, SITE, RELEASE_DATE, shots, heroShot, srcSetOf, routes, pathOf, diagrams, diagramWarnings,
  tm, installCommand, upgradeCommand,
  CONVERT, convertFile, missingOf, scriptName, scriptProblems, packageProblem, UPGRADE,
  posts, postsIn, postPath, translationOf, newsCopy, newsBase, textOf,
} = server;

// A line that no longer fits its box in a diagram (src/diagrams.js) is worth a look before deploying.
for (const [name, diagram] of Object.entries(diagrams)) {
  for (const warning of diagramWarnings(name, diagram)) console.warn(`warning: diagram ${warning}`);
}

// The page about Linux Mint may only open with the published file's own version, address and checksum.
if (CONVERT === 'open' && missingOf(convertFile).length) {
  throw new Error(`src/convert-content.js: the page is open, but convertFile has no ${missingOf(convertFile).join(', ')} yet`);
}

// The script of the one line on that page (public/install-caramos-mint.sh): never while the page is closed, and only for
// the file that the page names. Without it an open page would send people to the 404 page.
const scriptFile = join(dist, scriptName);
if (CONVERT === 'closed') {
  rmSync(scriptFile, { force: true });
} else if (existsSync(scriptFile)) {
  const problems = scriptProblems(readFileSync(scriptFile, 'utf8'), convertFile);
  if (problems.includes('script')) throw new Error(`public/${scriptName} is no whole filled script (make -C packages/caramos-convert web in the CaramOS repository)`);
  if (problems.length) throw new Error(`public/${scriptName}: ${problems.join(', ')} not those of convertFile in src/convert-content.js; fill it again (make -C packages/caramos-convert web)`);
} else if (CONVERT === 'open') {
  throw new Error(`src/convert-content.js: the page is open, but public/${scriptName} is missing`);
}

// The package itself, when the site gives it out (convertFile.folder is the site's own address): never while the page is
// closed, else exactly the one file whose name and checksum the page and the script say.
const packages = readdirSync(dist).filter((name) => /^caramos-convert_.*\.deb$/.test(name));
if (CONVERT === 'closed') {
  for (const name of packages) rmSync(join(dist, name));
} else if (convertFile.folder === SITE) {
  const sums = Object.fromEntries(packages.map((name) => [name, createHash('sha256').update(readFileSync(join(dist, name))).digest('hex')]));
  const problem = packageProblem(sums, convertFile);
  if (problem) throw new Error(`public/: ${problem} (convertFile in src/convert-content.js)`);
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
const ogImage = `${SITE}/assets/og-caramos-1.7.0.jpg`;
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
    en: ['free Linux desktop', 'Linux for beginners', 'Windows alternative', 'Linux that looks like Windows',
      'Linux Mint based distribution', 'Linux for old computers', 'Hyprland style desktop'],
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
  printing: {
    vi: ['máy in trên Linux', 'cài máy in Canon LBP2900 trên Linux', 'driver máy in Canon cho Linux', 'máy in Canon CAPT',
      'captdriver', 'LBP6300dn Linux', 'hủy lệnh in', 'hàng đợi in'],
    en: ['printers on Linux', 'Canon LBP2900 on Linux', 'Canon printer driver for Linux', 'Canon CAPT printer', 'captdriver',
      'cancel a print job'],
  },
  appcenter: {
    vi: ['App Center CaramOS', 'kho ứng dụng Linux', 'cài ứng dụng trên Linux', 'cài Zalo trên Linux', 'cài VS Code trên Linux',
      'cài Claude Code trên Linux', 'so sánh GNOME Software', 'Ubuntu App Center', 'Linux Mint Software Manager', 'KDE Discover'],
    en: ['CaramOS App Center', 'Linux app store', 'install apps on Linux', 'Zalo on Linux', 'VS Code on Linux',
      'GNOME Software comparison', 'Ubuntu App Center', 'Linux Mint Software Manager', 'KDE Discover'],
  },
  looks: {
    vi: ['CaramOS Looks', 'giao diện Linux đẹp', 'Linux giao diện giống Windows', 'Linux giao diện giống macOS', 'đổi giao diện Linux Mint',
      'Hyprland', 'Unity'],
    en: ['CaramOS Looks', 'Linux desktop themes', 'Linux that looks like Windows', 'Linux that looks like macOS', 'Hyprland style', 'Unity style'],
  },
  drivers: {
    vi: ['kiểm tra driver Linux', 'cài driver NVIDIA trên Linux', 'driver Wi-Fi Broadcom Linux', 'máy có chạy được Linux không', 'chạy thử Linux từ USB'],
    en: ['Linux driver check', 'NVIDIA driver on Linux', 'Broadcom Wi-Fi on Linux', 'will my computer run Linux', 'try Linux from USB'],
  },
  helpdesk: {
    vi: ['hỗ trợ CaramOS', 'hỏi đáp Linux tiếng Việt', 'báo lỗi CaramOS', 'cộng đồng Linux Việt Nam'],
    en: ['CaramOS support', 'Linux help in Vietnamese', 'report a CaramOS bug', 'Vietnamese Linux community'],
  },
  updates: {
    vi: ['cập nhật CaramOS', 'Linux tự cập nhật', 'Trung tâm cập nhật CaramOS', 'nâng cấp CaramOS'],
    en: ['CaramOS updates', 'automatic Linux updates', 'CaramOS Update Center', 'upgrade CaramOS'],
  },
  guide: {
    vi: ['CaramOS không cập nhật được', 'Trung tâm cập nhật CaramOS', 'nguồn cập nhật CaramOS', 'cập nhật phòng máy đóng băng'],
    en: ['CaramOS does not update', 'CaramOS Update Center', 'CaramOS update source', 'update a frozen computer lab'],
  },
  convert: {
    vi: ['chuyển Linux Mint sang CaramOS', 'Linux Mint tiếng Việt', 'Linux Mint 22.3', 'caramos-convert'],
    en: ['Linux Mint to CaramOS', 'convert Linux Mint', 'Linux Mint 22.3', 'caramos-convert'],
  },
  upgrade: {
    vi: ['lên CaramOS 2', 'nâng cấp CaramOS 1.7', 'Linux Mint 27', 'quay về CaramOS 1.7'],
    en: ['upgrade to CaramOS 2', 'upgrade CaramOS 1.7', 'Linux Mint 27', 'go back to CaramOS 1.7'],
  },
  contact: {
    vi: ['liên hệ CaramOS', 'Vietnam Linux Family', 'cộng đồng Linux Việt Nam'],
    en: ['contact CaramOS', 'Vietnam Linux Family', 'Vietnamese Linux community'],
  },
  questions: {
    vi: ['hỏi đáp CaramOS', 'câu hỏi thường gặp', 'Linux có cài được Zalo không', 'Linux có dùng được Word, Excel không',
      'máy 2 GB RAM dùng Linux', 'Windows 10 hết hỗ trợ'],
    en: ['CaramOS FAQ', 'Zalo on Linux', 'Word and Excel on Linux', 'Linux for 2 GB computers', 'Windows 10 end of support'],
  },
  changes: {
    vi: ['CaramOS có gì mới', 'lịch sử cập nhật CaramOS', 'ghi chú phát hành', 'tự động cập nhật'],
    en: ['what is new in CaramOS', 'CaramOS release notes', 'release history', 'automatic updates'],
  },
  tour: {
    vi: ['tính năng CaramOS', 'Control Center', 'thanh tác vụ giống Windows', 'so sánh với Linux Mint',
      'mẫu văn bản hành chính Nghị định 30'],
    en: ['CaramOS features', 'Control Center', 'Windows-like taskbar', 'compared with Linux Mint'],
  },
  together: {
    vi: ['cộng đồng Linux Việt Nam', 'Vietnam Linux Family', 'mã nguồn CaramOS', 'đóng góp mã nguồn mở'],
    en: ['Vietnamese Linux community', 'Vietnam Linux Family', 'CaramOS source code', 'contribute to open source'],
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
    acceptedAnswer: { '@type': 'Answer', text: answer.replaceAll('`', '') },
  })),
});

// Head tags and JSON-LD are read by machines: no word joiners from typeset (src/content.js) in them.
const escape = (text) => String(text).replace(/\u2060/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// JSON inside <script> must not be able to close the element.
const jsonLd = (data) => JSON.stringify(data, null, 2).replace(/\u2060/g, '').replace(/</g, '\\u003c');

// The home page's questions as plain text, the commands written out where the page shows them.
const homeQuestions = (lang) => tm[lang].faq.items.map(([question, parts]) => [question, parts
  .map((part) => (typeof part === 'string' ? part : { install: installCommand, upgrade: upgradeCommand }[part.command]))
  .join(' ')]);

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
          { '@type': 'SoftwareApplication', name: 'CaramOS Xfce', softwareVersion: VERSION, operatingSystem: 'Linux', applicationCategory: 'OperatingSystem', downloadUrl: links.isoXfce, fileSize: '2.9 GB', memoryRequirements: '2 GB RAM' },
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
      // the questions the home page shows (src/thuymac/tm-content.js), not the whole list: that is on /hoi-dap/
      faqNode(url, inLanguage, homeQuestions(lang)),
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
        ...(page === 'printing' ? {
          mentions: [
            { '@type': 'SoftwareApplication', name: 'captdriver', url: 'https://github.com/mounaiban/captdriver', operatingSystem: 'Linux', license: 'https://www.gnu.org/licenses/gpl-3.0.html' },
          ],
        } : {}),
        ...(page === 'appcenter' ? {
          mentions: [
            { '@type': 'SoftwareApplication', name: 'GNOME Software', url: 'https://apps.gnome.org/Software/', operatingSystem: 'Linux' },
            { '@type': 'SoftwareApplication', name: 'Ubuntu App Center', url: 'https://github.com/ubuntu/app-center', operatingSystem: 'Linux' },
            { '@type': 'SoftwareApplication', name: 'Linux Mint Software Manager (mintinstall)', url: 'https://github.com/linuxmint/mintinstall', operatingSystem: 'Linux' },
            { '@type': 'SoftwareApplication', name: 'KDE Discover', url: 'https://apps.kde.org/discover/', operatingSystem: 'Linux' },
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
        primaryImageOfPage: p.seo.image ? `${SITE}${p.seo.image}` : ogImage,
        dateModified: today,
      },
      ...extra,
      ...signingExtra,
      ...(p.faq ? [faqNode(url, inLanguage, p.faq.items)] : []),
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'CaramOS', item: home },
          { '@type': 'ListItem', position: 2, name: p.navName || menuLinks(t.menu).find(([, href]) => href === pathOf(page, lang))[0], item: url },
        ],
      },
    ],
  };
}

// News (src/news.js). A post's day becomes midnight in Vietnam; the pictures are absolute URLs.
const isoOf = (date) => `${date}T00:00:00+07:00`;
const absolute = (path) => `${SITE}${path}`;
const website = {
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: `${SITE}/`,
  name: 'CaramOS',
  inLanguage: ['vi-VN', 'en-US'],
  publisher: { '@id': org['@id'] },
};
const wordsIn = (post) => post.blocks.map((block) => (block.parts ? textOf(block.parts) : block.text ?? (block.items || []).map((item) => textOf(item.parts)).join(' ')))
  .join(' ').split(/\s+/).filter(Boolean).length;

// The news page: a CollectionPage listing every post of its language.
function newsGraph(lang, url) {
  const n = newsCopy[lang];
  const home = `${SITE}${pathOf('home', lang)}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      website,
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: n.seo.title,
        description: n.seo.description,
        inLanguage: lang === 'vi' ? 'vi-VN' : 'en-US',
        isPartOf: { '@id': `${SITE}/#website` },
        about: { '@id': `${SITE}/#software` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: postsIn(lang).map((post, index) => ({ '@type': 'ListItem', position: index + 1, url: absolute(postPath(post)), name: post.title })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'CaramOS', item: home },
          { '@type': 'ListItem', position: 2, name: n.navName, item: url },
        ],
      },
    ],
  };
}

// One post: its WebPage, its picture, the NewsArticle itself (with the 16:9, 4:3 and 1:1 pictures Google asks for)
// and the breadcrumb Home › News › post. A translated post names its translation.
function articleGraph(post, url) {
  const n = newsCopy[post.lang];
  const inLanguage = post.lang === 'vi' ? 'vi-VN' : 'en-US';
  const translation = translationOf(post);
  const newsUrl = absolute(newsBase[post.lang]);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      website,
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: post.seoTitle,
        description: post.description,
        inLanguage,
        isPartOf: { '@id': `${SITE}/#website` },
        primaryImageOfPage: { '@id': `${url}#primaryimage` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        datePublished: isoOf(post.date),
        dateModified: isoOf(post.updated),
      },
      {
        '@type': 'ImageObject',
        '@id': `${url}#primaryimage`,
        url: absolute(post.image.src),
        contentUrl: absolute(post.image.src),
        width: post.image.width,
        height: post.image.height,
        caption: post.image.alt,
        inLanguage,
      },
      {
        '@type': 'NewsArticle',
        '@id': `${url}#article`,
        url,
        headline: post.title,
        alternativeHeadline: post.seoTitle !== post.title ? post.seoTitle : undefined,
        description: post.description,
        image: post.image.crops.map(absolute),
        thumbnailUrl: absolute(post.image.small),
        datePublished: isoOf(post.date),
        dateModified: isoOf(post.updated),
        author: { '@type': 'Organization', '@id': org['@id'], name: org.name, url: org.url },
        publisher: { '@id': org['@id'] },
        mainEntityOfPage: { '@id': `${url}#webpage` },
        isPartOf: { '@type': 'CollectionPage', '@id': `${newsUrl}#webpage`, url: newsUrl, name: n.title },
        inLanguage,
        articleSection: post.category || undefined,
        keywords: post.tags.join(', '),
        about: { '@id': `${SITE}/#software` },
        wordCount: wordsIn(post),
        isAccessibleForFree: true,
        ...(translation ? { [post.lang === 'vi' ? 'workTranslation' : 'translationOfWork']: { '@id': `${absolute(postPath(translation))}#article` } } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'CaramOS', item: `${SITE}${pathOf('home', post.lang)}` },
          { '@type': 'ListItem', position: 2, name: n.navName, item: newsUrl },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
}

// The feed of each language's news, linked from the home and news pages.
const feedOf = (lang) => [newsCopy[lang].rssTitle, `${SITE}${newsBase[lang]}rss.xml`];

function headFor(page) {
  const tags = [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}" />`,
    `<meta http-equiv="content-language" content="${page.lang}" />`,
    // Let search engines show a large picture and a full-length snippet of the page.
    `<meta name="robots" content="${page.noindex ? 'noindex' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}" />`,
    `<link rel="canonical" href="${page.url}" />`,
  ];
  if (page.alternates) {
    for (const [hreflang, href] of page.alternates) tags.push(`<link rel="alternate" hreflang="${hreflang}" href="${href}" />`);
  }
  for (const [title, href] of page.feeds || []) {
    tags.push(`<link rel="alternate" type="application/rss+xml" title="${escape(title)}" href="${href}" />`);
  }
  // A news post has its own picture (1200 × 630) and says it is an article; every other page shares ogImage.
  const image = page.image || { url: ogImage, width: 1200, height: 630 };
  tags.push(
    `<meta property="og:site_name" content="CaramOS" />`,
    `<meta property="og:type" content="${page.article ? 'article' : 'website'}" />`,
    `<meta property="og:url" content="${page.url}" />`,
    `<meta property="og:title" content="${escape(page.title)}" />`,
    `<meta property="og:description" content="${escape(page.description)}" />`,
    `<meta property="og:image" content="${image.url}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="${image.width}" />`,
    `<meta property="og:image:height" content="${image.height}" />`,
    `<meta property="og:image:alt" content="${escape(page.ogAlt)}" />`,
    `<meta property="og:locale" content="${page.lang === 'vi' ? 'vi_VN' : 'en_US'}" />`,
  );
  if (!page.article || page.alternates) {
    tags.push(`<meta property="og:locale:alternate" content="${page.lang === 'vi' ? 'en_US' : 'vi_VN'}" />`);
  }
  if (page.article) {
    const { published, modified, section, tags: articleTags } = page.article;
    tags.push(
      `<meta property="article:published_time" content="${published}" />`,
      `<meta property="article:modified_time" content="${modified}" />`,
    );
    if (section) tags.push(`<meta property="article:section" content="${escape(section)}" />`);
    for (const tag of articleTags) tags.push(`<meta property="article:tag" content="${escape(tag)}" />`);
  }
  tags.push(
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(page.title)}" />`,
    `<meta name="twitter:description" content="${escape(page.description)}" />`,
    `<meta name="twitter:image" content="${image.url}" />`,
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
  // index.html has a robots line of its own, for every page but one that must not be found.
  if (page.noindex) html = html.replace(/<meta name="robots" content="index[^>]*>/g, '<meta name="robots" content="noindex" />');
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
];
// The home page opens on the drum face (landing audit, art guide 6.2): it is the largest thing on the first screen.
const drumPreload = `<link rel="preload" as="image" type="image/webp" fetchpriority="high" imagesizes="min(68svh, 88vw)" imagesrcset="/assets/thuymac/trong-mat-muc-928.webp 928w, /assets/thuymac/trong-mat-muc-640.webp 640w, /assets/thuymac/trong-mat-muc-420.webp 420w" />`;

// The Education page's first screen is the Computer Lab screenshot; the Business page's is the admin's Overview.
const fontsPreload = heroPreload.slice(0, 4);
const homePreload = [...heroPreload, drumPreload];
const imagePreload = (src) => `<link rel="preload" as="image" type="image/webp" href="${src}" fetchpriority="high" />`;
const pagePreload = {
  education: [...fontsPreload, imagePreload(`${shots}/lab-veyon-140.webp`)],
  business: [...fontsPreload, imagePreload(`${shots}/business-overview-030.webp`)],
  signing: [...fontsPreload, imagePreload(copy.vi.signing.hero.image[0])],
  typing: [...fontsPreload, imagePreload(copy.vi.typing.hero.image[0])],
  printing: [...fontsPreload],
  appcenter: [...fontsPreload, imagePreload(copy.vi.appcenter.hero.image[0])],
  looks: [...fontsPreload, imagePreload(copy.vi.lookGallery[0][3][0])],
  drivers: [...fontsPreload, imagePreload(copy.vi.drivers.hero.image[0])],
  helpdesk: [...fontsPreload, imagePreload(copy.vi.helpdesk.hero.image[0])],
  updates: [...fontsPreload, imagePreload(copy.vi.updates.hero.image[0])],
  guide: fontsPreload,
  convert: fontsPreload,
  upgrade: fontsPreload,
  contact: fontsPreload,
};

const urlOf = (page, lang) => `${SITE}${pathOf(page, lang)}`;
// hreflang: each page and its translation, with the Vietnamese one as the default.
const alternatesOf = (page) => [['vi', urlOf(page, 'vi')], ['en', urlOf(page, 'en')], ['x-default', urlOf(page, 'vi')]];

for (const { page, lang, path, slug } of routes) {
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
      preload: homePreload,
      feeds: [feedOf(lang)],
      graph: landingGraph(lang, url),
      body: render(page, lang),
    });
  } else if (page === 'news') {
    const n = newsCopy[lang];
    build({
      lang, file, url,
      alternates: alternatesOf('news'),
      title: n.seo.title,
      description: n.seo.description,
      ogAlt: t.seo.ogAlt,
      preload: fontsPreload,
      feeds: [feedOf(lang)],
      graph: newsGraph(lang, url),
      body: render(page, lang),
    });
  } else if (page === 'article') {
    const post = posts.find((item) => item.lang === lang && item.slug === slug);
    const translation = translationOf(post);
    const own = [lang, url];
    const other = translation && [translation.lang, absolute(postPath(translation))];
    build({
      lang, file, url,
      // hreflang only between a post and its translation; the Vietnamese one is the default.
      alternates: translation ? [own, other, ['x-default', lang === 'vi' ? url : other[1]]] : undefined,
      title: post.seoTitle,
      description: post.description,
      ogAlt: post.image.alt,
      image: { url: absolute(post.image.og), width: 1200, height: 630 },
      article: { published: isoOf(post.date), modified: isoOf(post.updated), section: post.category, tags: post.tags },
      preload: [...fontsPreload, `<link rel="preload" as="image" type="image/webp" href="${post.image.src}" imagesrcset="${post.image.small} 720w, ${post.image.src} ${post.image.width}w" imagesizes="(max-width: 860px) calc(100vw - 48px), 820px" fetchpriority="high" />`],
      feeds: [feedOf(lang)],
      graph: articleGraph(post, url),
      body: render(page, lang, slug),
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
      // Every page shows the same link preview (ogImage), so its description is the home page's; a page with its own
      // picture (seo.image, 1200 × 630, the App Center page) has its own description too.
      ogAlt: seo.image ? seo.imageAlt : t.seo.ogAlt,
      image: seo.image ? { url: `${SITE}${seo.image}`, width: 1200, height: 630 } : undefined,
      preload: pagePreload[page],
      noindex: (page === 'convert' && CONVERT !== 'open') || (page === 'upgrade' && UPGRADE !== 'open'),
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

// A news post's lastmod is the day it last changed, and its picture goes in as an image entry.
const urlEntry = (loc, alternatesForUrl, { lastmod = today, image } = {}) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
${(alternatesForUrl || []).map(([hreflang, href]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`).join('\n')}
${image ? `    <image:image><image:loc>${image}</image:loc></image:image>` : ''}
  </url>`.replace(/\n\n+/g, '\n');
const newsLastmod = (lang) => postsIn(lang).reduce((latest, post) => (post.updated > latest ? post.updated : latest), '') || today;
const postAlternates = (post) => {
  const translation = translationOf(post);
  if (!translation) return undefined;
  const vi = post.lang === 'vi' ? post : translation;
  const en = post.lang === 'en' ? post : translation;
  return [['vi', absolute(postPath(vi))], ['en', absolute(postPath(en))], ['x-default', absolute(postPath(vi))]];
};
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${['home', 'education', 'business', 'signing', 'typing', 'printing', 'appcenter', 'looks', 'drivers', 'helpdesk', 'updates', 'guide', ...(CONVERT === 'open' ? ['convert'] : []), ...(UPGRADE === 'open' ? ['upgrade'] : []), 'contact', 'questions', 'changes', 'tour', 'together'].flatMap((page) => ['vi', 'en'].map((lang) => urlEntry(urlOf(page, lang), alternatesOf(page)))).join('\n')}
${['vi', 'en'].map((lang) => urlEntry(urlOf('news', lang), alternatesOf('news'), { lastmod: newsLastmod(lang) })).join('\n')}
${posts.map((post) => urlEntry(absolute(postPath(post)), postAlternates(post), { lastmod: post.updated, image: absolute(post.image.src) })).join('\n')}
${urlEntry(`${SITE}/wallpapers/`)}
${urlEntry(`${SITE}/support/`)}
</urlset>
`);

// The news feeds, RSS 2.0, newest first. Dates are the day a post came out, at midnight in Vietnam.
const xml = (text) => String(text).replace(/\u2060/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const rfc822 = (date) => {
  const [year, month, day] = date.split('-').map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return `${days[weekday]}, ${String(day).padStart(2, '0')} ${months[month - 1]} ${year} 00:00:00 +0700`;
};
for (const lang of ['vi', 'en']) {
  const n = newsCopy[lang];
  const list = postsIn(lang);
  const feedUrl = `${SITE}${newsBase[lang]}rss.xml`;
  const items = list.map((post) => {
    const link = absolute(postPath(post));
    const size = statSync(join(dist, post.image.og.slice(1))).size;
    return `    <item>
      <title>${xml(post.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${rfc822(post.date)}</pubDate>
      <description>${xml(post.description)}</description>
${post.category ? `      <category>${xml(post.category)}</category>\n` : ''}      <enclosure url="${absolute(post.image.og)}" length="${size}" type="image/jpeg" />
    </item>`;
  }).join('\n');
  const out = join(dist, newsBase[lang].slice(1), 'rss.xml');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(n.rssTitle)}</title>
    <link>${SITE}${newsBase[lang]}</link>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
    <description>${xml(n.seo.description)}</description>
    <language>${lang === 'vi' ? 'vi-VN' : 'en-US'}</language>
${list.length ? `    <lastBuildDate>${rfc822(newsLastmod(lang))}</lastBuildDate>\n` : ''}${items}
  </channel>
</rss>
`);
}

// A plain-text summary for AI assistants that read /llms.txt (llmstxt.org); the same facts as the page.
const vi = copy.vi;
const en = copy.en;
const news = en.whatsNew;
// Keys and commands on the typing page are written {{like this}} (src/typing-content.js); plain text drops the marks.
const plain = (text) => text.replace(/\{\{|\}\}/g, '');
// The App Center page: its parts, and the names of the apps on its shelf (src/app-shelf-data.json).
const shelfData = JSON.parse(readFileSync(join(root, 'src', 'app-shelf-data.json'), 'utf8'));
function appCenterText({ shelf, find, manage, ask, safe }) {
  const item = ({ title, lead, points = [] }) => `- **${title}.** ${[lead, ...points].join(' ')}`;
  const names = (group) => shelfData.groups[group].map((id) => shelfData.apps[id].en.name).join(', ');
  return [
    `### ${shelf.title}\n\n${shelf.lead}`,
    Object.entries(shelf.groups).filter(([group]) => group !== 'familiar').map(([group, name]) => `- **${name}**: ${names(group)}`).join('\n'),
    `${shelf.more.map((part) => (typeof part === 'string' ? part : `${part[0]} (${part[1]})`)).join('')} ${shelf.note}`,
    ...[find, manage, ask].map((part) => `### ${part.title}\n\n${part.lead}\n\n${[
      ...(part.steps || []).map(([title, text], index) => `${index + 1}. **${title}.** ${text}`),
      ...[...(part.items || []), ...(part.more || [])].map(item),
    ].join('\n')}`),
    `### ${safe.title}\n\n${safe.lead}\n\n${safe.facts.map(([title, text]) => `- **${title}.** ${text}`).join('\n')}`,
  ].join('\n\n');
}
const llms = `# CaramOS

> ${en.faq.items[0][1]}

- Version: ${VERSION}, released ${RELEASE_DATE}. Website: ${SITE}/ (Vietnamese), ${SITE}/en/ (English).
- For schools: ${urlOf('education', 'en')}. For companies: ${urlOf('business', 'en')}.
- Download the Cinnamon edition (2.9 GB, computers with 4 GB of RAM or more): ${links.isoCinnamon}
- Download the Xfce edition (2.9 GB, 2 GB computers and school labs): ${links.isoXfce}
- Checksums: ${links.checksums} and ${links.checksumsXfce}
- Release notes: ${links.release}
- Source code (GPL-3.0): ${links.repo}
- Community: ${links.facebook}, ${links.telegram}, ${links.discord}
- More pages: questions ${urlOf('questions', 'en')}, what's new and the notes of every release ${urlOf('changes', 'en')}, features ${urlOf('tour', 'en')}, community and source code ${urlOf('together', 'en')}. In Vietnamese: ${urlOf('questions', 'vi')}, ${urlOf('changes', 'vi')}, ${urlOf('tour', 'vi')}, ${urlOf('together', 'vi')}.
- When a computer does not get the new version, step by step: ${urlOf('guide', 'en')} (English), ${urlOf('guide', 'vi')} (Vietnamese).${CONVERT === 'open' ? `\n- Turn a Linux Mint 22 computer into CaramOS without reinstalling: ${urlOf('convert', 'en')} (English), ${urlOf('convert', 'vi')} (Vietnamese).` : ''}${UPGRADE === 'open' ? `\n- Upgrade a CaramOS 1.7 computer to CaramOS 2, what can stop it, and the way back: ${urlOf('upgrade', 'en')} (English), ${urlOf('upgrade', 'vi')} (Vietnamese).` : ''}

## Linux cho người Việt (Linux for Vietnamese users)

${vi.seo.description}

${en.seo.description}

## ${news.title}

${news.lead}

${news.blocks.map((block) => `### ${block.title}\n\n${block.lead}${block.points ? `\n\n${block.points.map((point) => `- ${point}`).join('\n')}` : ''}`).join('\n\n')}

### ${news.moreTitle}

${news.more.map(([title, text]) => `- **${title}.** ${text}`).join('\n')}

## Linux for schools: CaramOS in school computer labs (Linux cho trường học)

${urlOf('education', 'en')} (English), ${urlOf('education', 'vi')} (Vietnamese). ${en.education.seo.description}

${vi.education.seo.description}

${en.education.lab.lead} ${en.education.lab.points.join(' ')}

${[en.education.oldPcs, en.education.textbook].map((block) => `${block.lead}`).join('\n\n')}

Learning apps in the App Center's "Education" group: ${en.education.apps.groups.flatMap(([, apps]) => apps.map(([name, text]) => `${name} (${text.charAt(0).toLowerCase()}${text.slice(1)})`)).join('; ')}.

### ${en.education.faq.title}

${en.education.faq.items.map(([question, answer]) => `- **${question}** ${answer}`).join('\n')}

### ${vi.education.faq.title}

${vi.education.faq.items.map(([question, answer]) => `- **${question}** ${answer}`).join('\n')}

## Linux for companies: CaramOS Business (Linux cho doanh nghiệp)

${urlOf('business', 'en')} (English), ${urlOf('business', 'vi')} (Vietnamese).

${vi.business.seo.description}

${en.business.hero.lead} ${en.business.hero.facts.map((fact) => `${fact.join(': ')}.`).join(' ')}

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

## Printers on Linux and CaramOS (Máy in trên Linux)

${urlOf('printing', 'en')} (English), ${urlOf('printing', 'vi')} (Vietnamese). ${en.printing.seo.description}

${en.printing.hero.lead} ${en.printing.hero.status.join(' ')}

Canon CAPT printers over USB: ${en.printing.usb.lead} ${en.printing.usb.groups.map(([title, text]) => `${title}: ${text}`).join(' ')} ${en.printing.usb.unsupported}

Canon CAPT printers on the network: ${en.printing.lan.lead}

Other printers: ${en.printing.others.lead} ${en.printing.others.drivers.map(([brand, text]) => `${brand}: ${text}`).join(' ')} ${en.printing.others.more}

Print Queue: ${en.printing.queue.lead}

### ${en.printing.faq.title}

${en.printing.faq.items.map(([question, answer]) => `- **${question}** ${answer}`).join('\n')}

### ${vi.printing.faq.title}

${vi.printing.faq.items.map(([question, answer]) => `- **${question}** ${answer}`).join('\n')}

## App Center (CaramOS's app store)

${urlOf('appcenter', 'en')} (English), ${urlOf('appcenter', 'vi')} (Vietnamese). ${en.appcenter.seo.description}

${en.appcenter.hero.lead}

${appCenterText(en.appcenter)}

### ${en.appcenter.compare.title}

${en.appcenter.compare.lead}

${en.appcenter.compare.rows.map(([label, ...cells]) => `- **${label}**: ${cells.map((cell, index) => `${en.appcenter.compare.head[index + 1]}: ${cell}`).join('; ')}`).join('\n')}

Sources: ${en.appcenter.compare.sources.map(([store, version, files]) => `${store} ${version}: ${files.map(([, href]) => href).join(', ')}`).join('; ')}.

### ${en.appcenter.faq.title}

${en.appcenter.faq.items.map(([question, answer]) => `- **${question}** ${answer}`).join('\n')}

### ${vi.appcenter.faq.title}

${vi.appcenter.faq.items.map(([question, answer]) => `- **${question}** ${answer}`).join('\n')}

## News (Tin tức)

${urlOf('news', 'en')} (English), ${urlOf('news', 'vi')} (Vietnamese). Feeds: ${feedOf('en')[1]}, ${feedOf('vi')[1]}.

${posts.map((post) => `- ${post.date}, ${post.lang === 'vi' ? 'Vietnamese' : 'English'}: [${post.title}](${absolute(postPath(post))}). ${post.description}`).join('\n')}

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
console.log('wrote 404.html, sitemap.xml, llms.txt, tin-tuc/rss.xml, en/news/rss.xml');
