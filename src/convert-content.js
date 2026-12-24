// The page "Đang dùng Linux Mint?" (/linux-mint/, /en/linux-mint/; page 'convert'): the file caramos-convert, which
// turns a Linux Mint 22 computer into CaramOS. What the page must say: docs/release-process.md in the CaramOS
// repository, the section about caramos-convert. The text is Markdown: src/guides/convert.vi.md and convert.en.md; the
// way back to Linux Mint is src/guides/way-back.txt (src/guides.js says how to renew it).
//
// THE SWITCH. The package comes out later than CaramOS 1.7.0, and only when the owner agrees.
//   'closed'   the site has no such page: no HTML is built, so both addresses answer 404
//   'preview'  the page is built, to look at it: noindex, no link to it anywhere, not in the sitemap
//   'open'     the page is public: in the menu, the sitemap and llms.txt. The build stops when a value below is missing
// When a CaramOS version is withdrawn, close the page the same day: the package takes the newest version on the PPA
// and does not ask how far it has been rolled out.
export const CONVERT = 'closed';

// The published file. Everything about it that changes with a new file is here.
export const convertFile = {
  version: '1.0.1', // from packages/caramos-convert/debian/changelog
  // The address without the file's name and without a slash at the end; on the page: folder/caramos-convert_<version>_all.deb.
  // The site's own address: the file lies in public/, goes away with the page, and the build compares its checksum.
  folder: 'https://caramos.vietnamlinuxfamily.net',
  sha256: 'f9b293a37ea21794ae8cfcf15163f3ed0e8d755239b9600c1e68295310aaa230', // sha256sum of the very file that was tried on a Linux Mint computer
  // Measured on virtual machines on 23 and 24/12/2026, with the trial run: 22.3 loads 41 to 72 MB and asks for 590 to 630 MB;
  // 22 loads 650 MB, 22.1 470 MB and 22.2 500 MB, and 22.1 asks for 2 GB. To be measured again with the published file.
  newDownload: '75 MB',
  newRoom: '1 GB',
  oldDownload: '500–650 MB',
  oldRoom: '2,5 GB',
};

// What is still missing before the page may be opened.
export function missingOf(file) {
  return [
    !/^\d+(\.\d+)+$/.test(file.version) && 'version',
    !/^https:\/\/[^\s?#]+[^/]$/.test(file.folder) && 'folder',
    !/^[0-9a-f]{64}$/.test(file.sha256) && 'sha256',
  ].filter(Boolean);
}

// The script of the one line (public/install-caramos-mint.sh), made by `make -C packages/caramos-convert web` in the
// CaramOS repository from the published file. The build leaves it out while the page is 'closed', and stops when the
// version, the address or the checksum in it are not those of convertFile (scripts/prerender.mjs).
export const scriptName = 'install-caramos-mint.sh';
export const oneLine = `curl -fsSL https://caramos.vietnamlinuxfamily.net/${scriptName} | sudo bash`;

// What is wrong with the script for this file: names of the values that differ, or ['script'] when it is no filled one,
// was cut (its last lines are main and the closing brace), or has Windows line ends.
export function scriptProblems(text, file = convertFile) {
  const value = (name) => text.match(new RegExp(`^${name}='([^'\\n]*)'$`, 'm'))?.[1];
  const found = { version: value('DEB_VERSION'), url: value('DEB_URL'), sha256: value('DEB_SHA256') };
  if (Object.values(found).some((one) => one === undefined || one.includes('@'))) return ['script'];
  if (!text.endsWith('\nmain "$@"\n}\n') || text.includes('\r')) return ['script'];
  const wanted = { version: file.version, url: `${file.folder}/caramos-convert_${file.version}_all.deb`, sha256: file.sha256 };
  return Object.keys(wanted).filter((key) => found[key] !== wanted[key]);
}

// What is wrong with the packages in public/ ({ name: SHA-256 }) for this file, or null: there is one, the page's own.
export function packageProblem(sums, file = convertFile) {
  const name = `caramos-convert_${file.version}_all.deb`;
  const names = Object.keys(sums);
  if (!names.includes(name)) return `${name} is missing`;
  if (names.length > 1) return `only ${name} belongs here, not ${names.filter((one) => one !== name).join(', ')}`;
  return sums[name] === file.sha256 ? null : `${name} has the SHA-256 ${sums[name]}, not ${file.sha256}`;
}

// The words that go into the text. A preview without the values shows what will stand there.
export function convertValues(lang, file = convertFile) {
  const name = `caramos-convert_${file.version || '0.0.0'}_all.deb`;
  // "2,5 GB" in Vietnamese, "2.5 GB" in English
  const size = (text) => (lang === 'en' ? text.replace(',', '.') : text);
  return {
    file: name,
    url: `${file.folder || 'https://example.invalid'}/${name}`,
    oneLine,
    script: `/${scriptName}`,
    sha256: file.sha256 || '0'.repeat(64),
    iso: lang === 'en' ? '/en/#download' : '/#download',
    newDownload: size(file.newDownload),
    newRoom: size(file.newRoom),
    oldDownload: size(file.oldDownload),
    oldRoom: size(file.oldRoom),
  };
}

export const convertPaths = { vi: '/linux-mint/', en: '/en/linux-mint/' };

export const convertCopy = {
  vi: {
    seo: {
      title: 'Chuyển Linux Mint sang CaramOS, không cài lại máy',
      description: 'Máy đang chạy Linux Mint 22 chuyển sang CaramOS bằng một file .deb. Tài liệu, ứng dụng giữ nguyên, máy chạy thử trên một bản sao rồi mới đổi thật.',
    },
    navName: 'Đang dùng Linux Mint?',
    title: 'Đang dùng Linux Mint?',
    lead: 'Máy đang chạy Linux Mint 22 chuyển thành CaramOS được, không phải cài lại. Tài liệu và các ứng dụng đang có vẫn giữ nguyên. Chương trình kiểm tra máy và chạy thử tất cả trên một bản sao trước, ổn rồi mới đổi thật.',
    otherLanguage: ['Read this page in English', 'en'],
    // Added to way 3 of the way back: the text on the site cannot know a computer's own software sources.
    ownFile: 'Nếu máy còn file `/var/lib/caramos/before-caramos/CACH-QUAY-LAI.txt` thì bạn làm theo file đó, vì lệnh cho đúng máy của bạn nằm trong đó.',
    toc: 'Trong trang này',
    copy: 'Sao chép',
    copied: 'Đã chép',
    copiedStatus: 'Đã chép vào bộ nhớ tạm.',
  },
  en: {
    seo: {
      title: 'Turn Linux Mint into CaramOS without reinstalling',
      description: 'One .deb file turns a Linux Mint 22 computer into CaramOS. Your files and apps stay, and everything is tried on a copy of your system before anything changes.',
    },
    navName: 'Already on Linux Mint?',
    title: 'Already on Linux Mint?',
    lead: 'A computer with Linux Mint 22 can become CaramOS without a reinstall. Your files and the apps you have stay. The program first checks the computer and tries everything on a throw-away copy; it changes your system only when that went well.',
    otherLanguage: ['Đọc trang này bằng tiếng Việt', 'vi'],
    ownFile: 'If the computer still has the file `/var/lib/caramos/before-caramos/CACH-QUAY-LAI.txt`, follow that one: it has the commands for your own software sources.',
    toc: 'On this page',
    copy: 'Copy',
    copied: 'Copied',
    copiedStatus: 'Copied to the clipboard.',
  },
};
