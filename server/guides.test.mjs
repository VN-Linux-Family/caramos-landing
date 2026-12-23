import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { blocksOf } from '../src/markdown.js';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const every = (blocks) => blocks.flatMap((block) => [block, ...(block.items || []).flatMap((item) => every(item.blocks))]);
const codes = (blocks) => every(blocks).filter((block) => block.type === 'code').map((block) => block.text);

test('what is indented under a step stays in that step', () => {
  const blocks = blocksOf('1. Mở máy:\n\n   ```\n   sudo a "b"\n     c\n   ```\n\n   Xong.\n\n2. Bấm:\n   - một\n   - hai\n3. Hết,\n   thật.\n\nSau.', 'test');
  assert.deepEqual(blocks.map((block) => block.type), ['ol', 'p']);
  const [first, second, third] = blocks[0].items;
  assert.deepEqual(first.blocks.map((block) => block.type), ['code', 'p']);
  assert.equal(first.blocks[0].text, 'sudo a "b"\n  c');
  assert.equal(second.blocks[0].items.length, 2);
  assert.equal(third.parts[0].text, 'Hết, thật.');
  // A paragraph right after a command under the last step is not part of that step.
  const [steps, after] = blocksOf('- Gõ:\n\n   ```\n   a\n   ```\n- Gõ:\n\n   ```\n   b\n   ```\n\nXong rồi.', 'test');
  assert.deepEqual(steps.items.map((item) => item.parts[0].text), ['Gõ:', 'Gõ:']);
  assert.deepEqual(after, { type: 'p', parts: [{ text: 'Xong rồi.' }] });
});

test('a table keeps its rows, and needs the line under its head', () => {
  const [table] = blocksOf('| A | B |\n|---|---|\n| **x** | `y` |', 'test');
  assert.deepEqual(table.rows, [[[{ bold: 'x' }], [{ code: 'y' }]]]);
  assert.throws(() => blocksOf('| A | B |\n| x | y |', 'test'), /\|---\|/);
});

// The Update Center, answers to tickets and notices name the sections of the update guide by number.
test('the update guide has the same ten sections, commands and pictures in both languages', () => {
  const [vi, en] = ['vi', 'en'].map((lang) => ({ lang, text: read(`src/guides/update.${lang}.md`) }));
  for (const guide of [vi, en]) {
    const numbers = [...guide.text.matchAll(/^## (\d+)\. /gm)].map((match) => Number(match[1]));
    assert.deepEqual(numbers, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], guide.lang);
    const anchor = guide.lang === 'vi' ? 'muc' : 'section';
    for (const [, target] of guide.text.matchAll(/\]\(#([^)]+)\)/g)) assert.match(target, new RegExp(`^${anchor}-(10|[1-9])$`));
    const blocks = every(blocksOf(guide.text, guide.lang));
    const pictures = blocks.filter((block) => block.type === 'img');
    assert.equal(pictures.length, 2);
    for (const { src } of pictures) assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), src);
    guide.codes = codes(blocksOf(guide.text, guide.lang));
  }
  assert.deepEqual(vi.codes, en.codes);
  assert.equal(vi.codes.length, 8);
});
