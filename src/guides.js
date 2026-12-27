// The guides: long how-to texts in Markdown (src/guides/<name>.<lang>.md, read by src/markdown.js), one component
// (src/GuidePage.jsx). A heading that starts with a number gets that number as its id: "## 7. …" is #muc-7 on the
// Vietnamese page and #section-7 on the English one, so a link to a section holds when its title changes. The number
// in such a link stays on the line of its word.
import { copy } from './content.js';
import { blocksOf } from './markdown.js';
import updateVi from './guides/update.vi.md?raw';
import updateEn from './guides/update.en.md?raw';
import { CONVERT, convertCopy, convertValues } from './convert-content.js';
import { wayBackBlocks } from './way-back.js';
import convertVi from './guides/convert.vi.md?raw';
import convertEn from './guides/convert.en.md?raw';
import wayBack from './guides/way-back.txt?raw';
import { UPGRADE } from './upgrade-content.js';
import upgradeVi from './guides/upgrade.vi.md?raw';
import upgradeEn from './guides/upgrade.en.md?raw';

const numbered = { vi: 'muc', en: 'section' };

function guide(raw, lang, name, values = {}) {
  const text = raw.replace(/\[([^\]\s]+) (\d+)\]\(#/g, '[$1\u00a0$2](#').replace(/\{(\w+)\}/g, (all, key) => {
    if (!(key in values)) throw new Error(`guide ${name}.${lang}.md: nothing to put in ${all}`);
    return values[key];
  });
  return blocksOf(text, `guide ${name}.${lang}.md`).map((block) => {
    const number = block.type === 'h2' && (block.parts[0].text || '').match(/^(\d+)\. /)?.[1];
    return number ? { ...block, id: `${numbered[lang]}-${number}` } : block;
  });
}

// The version an up-to-date computer shows, {current} in the text. The guide is written for the move to CaramOS 1.7,
// and goes live before every computer can have it: until the release notes have a 1.7, the newest release in them is
// the one to compare with.
const newest = copy.vi.releaseNotes[0][0];
const [major, minor] = newest.split('.').map(Number);
const current = major > 1 || minor >= 7 ? '1.7' : newest;

export const guides = {
  guide: {
    vi: guide(updateVi, 'vi', 'update', { current }),
    en: guide(updateEn, 'en', 'update', { current }),
  },
  // Only when the page exists (src/convert-content.js), so that a closed page's text is not in the site's script either.
  ...(CONVERT === 'closed' ? {} : {
    convert: {
      vi: [...guide(convertVi, 'vi', 'convert', convertValues('vi')), ...wayBackBlocks(wayBack, 'vi', convertCopy.vi.ownFile)],
      en: [...guide(convertEn, 'en', 'convert', convertValues('en')), ...wayBackBlocks(wayBack, 'en', convertCopy.en.ownFile)],
    },
  }),
  ...(UPGRADE === 'closed' ? {} : {
    upgrade: { vi: guide(upgradeVi, 'vi', 'upgrade'), en: guide(upgradeEn, 'en', 'upgrade') },
  }),
};
