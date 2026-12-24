// The guide "Lên CaramOS 2" (src/upgrade-content.js): closed in this branch, the same sections in both languages, links
// that land, and no date that the site would have to keep.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { blocksOf } from '../src/markdown.js';
import { UPGRADE, upgradeCopy, upgradePaths } from '../src/upgrade-content.js';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('the page stays closed until the offer', () => {
  assert.ok(['closed', 'preview', 'open'].includes(UPGRADE));
  assert.equal(UPGRADE, 'closed', 'this branch prepares the page; it opens on the day of the offer');
  assert.deepEqual(upgradePaths, { vi: '/huong-dan/len-caramos-2/', en: '/en/guide/caramos-2/' });
});

test('both languages have the same numbered sections, each link lands, and both parse', () => {
  const sections = {};
  for (const lang of ['vi', 'en']) {
    const text = read(`src/guides/upgrade.${lang}.md`);
    sections[lang] = [...text.matchAll(/^## (\d+)\. /gm)].map((match) => Number(match[1]));
    assert.deepEqual(sections[lang], [1, 2, 3, 4, 5], lang);
    const anchor = lang === 'vi' ? 'muc' : 'section';
    for (const [, target] of text.matchAll(/\]\(#([^)]+)\)/g)) assert.match(target, new RegExp(`^${anchor}-[1-5]$`), lang);
    for (const [, target] of text.matchAll(/\]\((\/[^)]*)\)/g)) {
      assert.ok(['/huong-dan/cap-nhat/', '/en/guide/updates/'].includes(target), `${lang}: ${target}`);
    }
    assert.ok(blocksOf(text, lang).length > 10);
    assert.ok(upgradeCopy[lang].title && upgradeCopy[lang].lead && upgradeCopy[lang].seo.description, lang);
  }
});

// No text promises a date: the only one is how long 1.7 is supported, which Linux Mint and Ubuntu already say.
test('no date is promised, and nothing is said that the owner has not decided', () => {
  for (const lang of ['vi', 'en']) {
    const text = `${read(`src/guides/upgrade.${lang}.md`)}\n${JSON.stringify(upgradeCopy[lang])}`;
    const years = [...text.matchAll(/\b20\d\d\b/g)].map((match) => match[0]);
    assert.ok(years.every((year) => year === '2029'), `${lang}: ${years}`);
    assert.doesNotMatch(text, /2031|dự kiến|sắp ra|sẽ ra mắt|coming soon|expected|will be released|tháng (?!4\/2029)\d+|ngày \d+\/\d+/i, lang);
  }
});
