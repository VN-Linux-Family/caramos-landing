import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CONVERT, convertFile, convertValues, missingOf } from '../src/convert-content.js';
import { wayBackBlocks } from '../src/way-back.js';
import { blocksOf } from '../src/markdown.js';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const whole = { ...convertFile, version: '1.0.0', folder: 'https://download.example/linux-mint', sha256: 'a'.repeat(64) };
const filled = (lang) => read(`src/guides/convert.${lang}.md`).replace(/\{(\w+)\}/g, (all, key) => {
  const value = convertValues(lang, whole)[key];
  assert.ok(value, `${lang}: nothing for ${all}`);
  return value;
});
const every = (blocks) => blocks.flatMap((block) => [block, ...(block.items || []).flatMap((item) => every(item.blocks))]);
const commandsOf = (blocks) => every(blocks).filter((block) => block.type === 'code').map((block) => block.text);

test('the Linux Mint page opens only with a version, an address and a checksum', () => {
  assert.ok(['closed', 'preview', 'open'].includes(CONVERT));
  if (CONVERT === 'open') assert.deepEqual(missingOf(convertFile), []);
  assert.deepEqual(missingOf(whole), []);
  assert.deepEqual(missingOf({ version: '', folder: '', sha256: '' }), ['version', 'folder', 'sha256']);
  assert.deepEqual(missingOf({ ...whole, folder: 'https://caramos.example/tai/' }), ['folder']);
  assert.deepEqual(missingOf({ ...whole, sha256: 'A'.repeat(64) }), ['sha256']);
});

// docs/release-process.md in the CaramOS repository: three lines, and between the second and the third the sentence
// that says to go on only with the same checksum. wget names the file after the address, so that ends in the file's name.
test('the three lines of the terminal, with the comparison before the last one', () => {
  for (const [lang, sentence] of [['vi', 'Chỉ làm tiếp khi mã hiện ra giống hệt mã'], ['en', 'Go on only if the sum you see is exactly']]) {
    const blocks = blocksOf(filled(lang), lang);
    const first = blocks.findIndex((block) => block.type === 'code' && block.text.startsWith('wget '));
    assert.equal(blocks[first].text, 'wget https://download.example/linux-mint/caramos-convert_1.0.0_all.deb\nsha256sum caramos-convert_1.0.0_all.deb');
    assert.ok(blocks[first + 1].parts[0].text.startsWith(sentence), lang);
    assert.equal(blocks[first + 1].parts.at(-1).code, 'a'.repeat(64));
    assert.equal(blocks[first + 2].text, 'sudo apt install ./caramos-convert_1.0.0_all.deb');
    assert.doesNotMatch(filled(lang), /\|\s*(sudo\s+)?bash/);
  }
  assert.deepEqual(commandsOf(blocksOf(filled('vi'), 'vi')), commandsOf(blocksOf(filled('en'), 'en')));
});

test('the way back is the finished text, whole, in both languages', () => {
  const raw = read('src/guides/way-back.txt');
  assert.doesNotMatch(raw, /@[A-Z_]+@/, 'this is the template, not the text it makes');
  const [vi, en] = ['vi', 'en'].map((lang) => wayBackBlocks(raw, lang, 'Own file.'));
  for (const blocks of [vi, en]) {
    const heads = blocks.filter((block) => block.type === 'h3').map((block) => block.parts[0].text);
    assert.equal(heads.length, 4);
    assert.deepEqual(heads.slice(0, 3).map((head) => head.slice(0, 3)), ['1. ', '2. ', '3. ']);
    const third = blocks.findIndex((block) => block.type === 'h3' && block.parts[0].text.startsWith('3. '));
    assert.deepEqual(blocks[third + 1], { type: 'note', parts: [{ text: 'Own file.' }] });
  }
  assert.deepEqual(commandsOf(vi), commandsOf(en));
  // Every indented line of the text is there as a command, and nothing else is.
  const indented = raw.split('\n').filter((line) => line.startsWith('    ')).map((line) => line.slice(4));
  assert.deepEqual([...commandsOf(vi), ...commandsOf(en)].join('\n').split('\n'), indented);
  // And every other line is a heading, a paragraph or a step of its own: 2 titles less, 2 sentences of the site more.
  const prose = raw.split('\n').filter((line) => line && !line.startsWith('    '));
  const pieces = every([...vi, ...en]).flatMap((block) => (block.items ? block.items : block.parts ? [block] : []));
  assert.equal(pieces.length, prose.length);
});
