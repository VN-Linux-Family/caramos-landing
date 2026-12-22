import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { movedHash } from '../src/thuymac/moved.js';

// The paths the site has (src/routes.js imports Vite-only modules, so read them from the source).
const paths = new Set([...readFileSync(new URL('../src/routes.js', import.meta.url), 'utf8').matchAll(/path: '([^']+)'/g)].map((m) => m[1]));
paths.add('/tin-tuc/').add('/en/news/');

test('old home hashes that README, release notes and unikorn posts use land on the right page', () => {
  assert.equal(movedHash('#release-notes', 'vi'), '/co-gi-moi/#release-notes');
  assert.equal(movedHash('#release-notes', 'en'), '/en/whats-new/#release-notes');
  assert.equal(movedHash('#printers', 'vi'), '/may-in/');
  assert.equal(movedHash('#printers-usb', 'en'), '/en/printers/#canon-cam-usb');
  assert.equal(movedHash('#editions', 'vi'), '#download');
  assert.equal(movedHash('#xfce', 'en'), '#download');
  assert.equal(movedHash('#ota', 'vi'), '#hoi-5');
  assert.equal(movedHash('#donate', 'vi'), '#ung-ho');
  assert.equal(movedHash('#v1.5.4', 'vi'), '/co-gi-moi/#v1.5.4');
  assert.equal(movedHash('#features-compare', 'vi'), '/tinh-nang/#compare');
  assert.equal(movedHash('#feature-look', 'en'), '/en/features/#feature-look');
  assert.equal(movedHash('#feature-app-center', 'vi'), '/tinh-nang/');
  assert.equal(movedHash('#feature-lunar', 'vi'), '/co-gi-moi/#feature-lunar');
  assert.equal(movedHash('#community-code', 'en'), '/en/community/');
});

test('the numbered steps the home page had land on the part that took their place', () => {
  const home = readFileSync(new URL('../src/thuymac/ThuyMacHome.jsx', import.meta.url), 'utf8');
  for (const id of ['cach-hoat-dong', 'buoc-01', 'buoc-02', 'buoc-03', 'buoc-04', 'buoc-05', 'buoc-06', 'khep-vong', 'cong-ty-truong-hoc']) {
    const to = movedHash(`#${id}`, 'vi');
    assert.match(to, /^#/, id);
    assert.ok(home.includes(`id="${to.slice(1)}"`) || home.includes(`id: '${to.slice(1)}'`), `${id} -> ${to}`);
  }
});

test('hashes the home page still has, or never had, stay put', () => {
  for (const h of ['#download', '#faq', '#dong-hanh', '#hoi-5', '#nothing-here', '#%E0%A4%A', '']) assert.equal(movedHash(h, 'vi'), null);
});

test('every page a moved hash points at exists', () => {
  const old = ['release-notes', 'whats-new', 'features', 'compare', 'printers', 'printers-network', 'go-tieng-viet', 'school', 'business', 'news', 'community-channels', 'ecosystem', 'opensource'];
  for (const lang of ['vi', 'en']) for (const id of old) {
    const to = movedHash(`#${id}`, lang);
    assert.ok(paths.has(to.split('#')[0]), `${lang} #${id} -> ${to}`);
  }
});
