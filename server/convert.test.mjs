import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CONVERT, convertFile, convertValues, missingOf, oneLine, packageProblem, scriptName, scriptProblems } from '../src/convert-content.js';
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
    assert.deepEqual(filled(lang).match(/^.*\|\s*(sudo\s+)?bash.*$/gm), [oneLine]);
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

// The one line comes first, with the site's copy button, then the sentence about what it does and the link to read it.
test('the one line comes before the mouse and the three lines', () => {
  assert.equal(oneLine, 'curl -fsSL https://caramos.vietnamlinuxfamily.net/install-caramos-mint.sh | sudo bash');
  for (const [lang, heading] of [['vi', 'Cách nhanh nhất'], ['en', 'The quickest way']]) {
    const blocks = blocksOf(filled(lang), lang);
    const at = blocks.findIndex((block) => block.type === 'h3' && block.parts[0].text === heading);
    assert.ok(at > 0, lang);
    const line = blocks.findIndex((block) => block.type === 'code' && block.text === oneLine);
    const wget = blocks.findIndex((block) => block.type === 'code' && block.text.startsWith('wget '));
    assert.ok(at < line && line < wget, lang);
    assert.notEqual(blocks[line].copy, false, `${lang}: the line has the copy button`);
    const after = blocks[line + 1].parts;
    assert.ok(after.some((part) => part.href === `/${scriptName}`), `${lang}: a link to read the script`);
    assert.equal(blocks.slice(at + 1, line).filter((block) => block.type === 'h3').length, 0);
  }
});

const sha = 'b'.repeat(64);
const file = { version: '1.0.0', folder: 'https://download.example/linux-mint', sha256: sha };
const script = (version, url, sum) => `#!/usr/bin/env bash\n{\nset -euo pipefail\n\nDEB_VERSION='${version}'\nDEB_URL='${url}'\nDEB_SHA256='${sum}'\n\nmain() {\n    :\n}\n\nmain "$@"\n}\n`;
const url = 'https://download.example/linux-mint/caramos-convert_1.0.0_all.deb';

test('the script on the site is the one of the file that the page names', () => {
  assert.deepEqual(scriptProblems(script('1.0.0', url, sha), file), []);
  assert.deepEqual(scriptProblems(script('1.0.1', url.replace('1.0.0', '1.0.1'), sha), file), ['version', 'url']);
  assert.deepEqual(scriptProblems(script('1.0.0', url.replace('download.', 'other.'), sha), file), ['url']);
  assert.deepEqual(scriptProblems(script('1.0.0', url, 'c'.repeat(64)), file), ['sha256']);
  assert.deepEqual(scriptProblems(script('@VERSION@', '@URL@', '@SHA256@'), file), ['script']);
  assert.deepEqual(scriptProblems('<!doctype html><title>404</title>', file), ['script']);
  const good = script('1.0.0', url, sha);
  for (const cut of [good.slice(0, -2), good.slice(0, good.indexOf('main "$@"')), good.replaceAll('\n', '\r\n')]) {
    assert.deepEqual(scriptProblems(cut, file), ['script'], 'cut, or with Windows line ends');
  }
});

test('the package on the site is the one file that the page names', () => {
  const name = 'caramos-convert_1.0.0_all.deb';
  assert.equal(packageProblem({ [name]: sha }, file), null);
  assert.match(packageProblem({}, file), /is missing/);
  assert.match(packageProblem({ 'caramos-convert_0.9_all.deb': sha }, file), /is missing/);
  assert.match(packageProblem({ [name]: sha, 'caramos-convert_0.9_all.deb': sha }, file), /only .* not caramos-convert_0\.9_all\.deb/);
  assert.match(packageProblem({ [name]: 'c'.repeat(64) }, file), /has the SHA-256 c{64}, not b{64}/);
});

// "read this script first" on the page: the site sends .sh as application/x-sh with nosniff, which browsers save.
test('the script opens in the browser as plain text', () => {
  const rule = read('public/_headers').split(/\n(?=\S)/).find((block) => block.startsWith(`/${scriptName}\n`));
  assert.deepEqual(rule?.trimEnd().split('\n').slice(1), ['  Content-Type: text/plain; charset=utf-8']);
});
