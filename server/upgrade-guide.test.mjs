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

// What the page says is what caramos-upgrade does (d643fdf52): 30 days for the way back, which it then deletes by
// itself (wayback.tidy); half an hour to over an hour for the real upgrade (pages.py "time"); the questions after three
// starts (offline.py, keys 1 and 2); the boot entry "Quay về CaramOS 1.7" (data/42_caramos_before). A lab on Veyon 4.11
// goes one computer at a time (batch 3, C-4 a), a student's computer only by its administrator, with the commands of
// caramos-upgrade's README (code-2.0-up3-u 27c58c4c3); Veyon 4.7 and Epoptes are refused with their way out.
test('the page says what the program does, and nothing it does not', () => {
  const vi = read('src/guides/upgrade.vi.md');
  const en = read('src/guides/upgrade.en.md');
  for (const [text, says] of [[vi, ['30 ngày', 'từ nửa tiếng tới hơn một tiếng', 'nhấn **1**', 'nhấn **2**', 'Quay về CaramOS 1.7',
    'phòng máy lên từng máy một', 'máy giáo viên lên trước hay sau cũng được', 'Veyon 4.7', 'Epoptes', 'Máy học sinh không bao giờ tự nhận lời mời', 'sudo caramos-ota --upgrade-offer on', 'sudo caramos-ota --get-upgrade', 'caramos-upgrade --window', 'cứ ở CaramOS 1.7, và cả phòng vẫn học như thường', 'máy tự xóa bản sao',
    '2,6 GB', '3,1 GB', 'Chưa có chỗ cất bản sao hệ thống', 'VirtualBox']],
  [en, ['30 days', 'from half an hour to over an hour', 'press **1**', 'press **2**', 'Back to CaramOS 1.7',
    'a lab moves one computer at a time', 'teacher\'s computer goes first or last', 'Veyon 4.7', 'Epoptes', 'A student computer is never invited by itself', 'sudo caramos-ota --upgrade-offer on', 'sudo caramos-ota --get-upgrade', 'caramos-upgrade --window', 'stays on CaramOS 1.7, and the lab keeps working',
    'the computer deletes it', '2.6 GB', '3.1 GB', 'No room for the copy of the system', 'VirtualBox']]]) {
    for (const words of says) assert.ok(text.includes(words), words);
  }
  // Said before, and not what the program does.
  assert.doesNotMatch(vi, /cả phòng lên cùng lúc|vài tiếng|Trung tâm cập nhật hỏi bạn có muốn xóa|sắp ra mắt/);
  assert.doesNotMatch(en, /whole lab is upgraded together|a few hours|asks whether to delete|coming soon/i);
});
