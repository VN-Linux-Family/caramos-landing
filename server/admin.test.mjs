import assert from 'node:assert/strict';
import test from 'node:test';
import {
  COOKIE, cookieValue, handleAdmin, hashPassword, makeSession, sameText, validSession, verifyPassword,
} from './admin.js';
import { sqliteD1 } from './sqlite-d1.mjs';

const ORIGIN = 'https://caramos.vietnamlinuxfamily.net';
const NOW = new Date('2026-11-27T02:00:00Z');
const SECRET = 's'.repeat(40);
const PASSWORD = 'mật khẩu thật dài 2026';

async function environment(migrations = ['0004_notices.sql', '0008_rollout.sql']) {
  return {
    DB: sqliteD1(migrations),
    ADMIN_USER: 'caramos',
    ADMIN_PASSWORD_HASH: await hashPassword(PASSWORD, new Uint8Array(16).fill(7), 10000),
    ADMIN_SESSION_SECRET: SECRET,
  };
}

function request(path, { method = 'GET', form, cookie, origin = ORIGIN, fetchSite, ip = '203.0.113.9' } = {}) {
  const headers = { 'CF-Connecting-IP': ip };
  if (method === 'POST' && origin !== null) headers.Origin = origin;
  if (fetchSite) headers['Sec-Fetch-Site'] = fetchSite;
  if (cookie) headers.Cookie = `${COOKIE}=${cookie}`;
  let body;
  if (form) {
    body = new URLSearchParams(form).toString();
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
  }
  return new Request(`${ORIGIN}/quan-tri${path ? `/${path}` : ''}`, { method, headers, body });
}

async function signIn(env, now = NOW) {
  const response = await handleAdmin(request('dang-nhap', { method: 'POST', form: { user: 'caramos', password: PASSWORD } }),
    env, 'dang-nhap', now);
  assert.equal(response.status, 303);
  return cookieValue(response.headers.get('Set-Cookie'));
}

test('passwords are checked against their PBKDF2 hash', async () => {
  const stored = await hashPassword('một mật khẩu dài', new Uint8Array(16).fill(1), 10000);
  assert.match(stored, /^pbkdf2-sha256\$10000\$[A-Za-z0-9+/=]+\$[A-Za-z0-9+/=]+$/);
  assert.equal(await verifyPassword('một mật khẩu dài', stored), true);
  assert.equal(await verifyPassword('một mật khẩu dài ', stored), false);
  assert.equal(await verifyPassword('một mật khẩu dài', 'sha1$1$abc$def'), false);
  assert.equal(await verifyPassword('một mật khẩu dài', 'pbkdf2-sha256$500$AAAA$BBBB'), false, 'too few rounds');
  assert.equal(await verifyPassword('x', undefined), false);
  assert.equal(sameText('abc', 'abc'), true);
  assert.equal(sameText('abc', 'abd'), false);
});

test('a session is signed, for one account, and ends', async () => {
  const value = await makeSession(SECRET, 'caramos', NOW);
  assert.equal(await validSession(value, SECRET, 'caramos', NOW), true);
  assert.equal(await validSession(value, SECRET, 'someone', NOW), false);
  assert.equal(await validSession(value, 't'.repeat(40), 'caramos', NOW), false);
  assert.equal(await validSession(value.replace(/.$/, (c) => (c === 'A' ? 'B' : 'A')), SECRET, 'caramos', NOW), false);
  assert.equal(await validSession(value, SECRET, 'caramos', new Date(NOW.getTime() + 13 * 3600 * 1000)), false);
  assert.equal(await validSession('', SECRET, 'caramos', NOW), false);
  assert.equal(cookieValue(`a=1; ${COOKIE}=x.y; b=2`), 'x.y');
});

test('without its secrets the page does not exist', async () => {
  const env = await environment();
  delete env.ADMIN_PASSWORD_HASH;
  assert.equal((await handleAdmin(request(''), env, '', NOW)).status, 404);
  const short = { ...(await environment()), ADMIN_SESSION_SECRET: 'short' };
  assert.equal((await handleAdmin(request(''), short, '', NOW)).status, 404);
});

test('signing in: the form, a wrong password, the cookie', async () => {
  const env = await environment();
  const page = await handleAdmin(request(''), env, '', NOW);
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /<form class="card" method="post" action="\/quan-tri\/dang-nhap">/);
  assert.match(page.headers.get('Content-Security-Policy'), /frame-ancestors 'none'/);
  assert.equal(page.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');
  // no-referrer made browsers send "Origin: null" with this very form (the sign-in answered Forbidden, 2026-11-27).
  assert.equal(page.headers.get('Referrer-Policy'), 'same-origin');
  assert.match(html, /<meta name="referrer" content="same-origin">/);
  assert.doesNotMatch(html, /no-referrer/);
  const wrong = await handleAdmin(request('dang-nhap', { method: 'POST', form: { user: 'caramos', password: 'sai' } }), env,
    'dang-nhap', NOW);
  assert.equal(wrong.status, 401);
  assert.match(await wrong.text(), /Tài khoản hoặc mật khẩu không đúng/);
  const right = await handleAdmin(request('dang-nhap', { method: 'POST', form: { user: 'caramos', password: PASSWORD } }), env,
    'dang-nhap', NOW);
  assert.equal(right.status, 303);
  assert.equal(right.headers.get('Location'), '/quan-tri');
  const cookie = right.headers.get('Set-Cookie');
  for (const part of ['Path=/quan-tri', 'HttpOnly', 'Secure', 'SameSite=Strict', 'Max-Age=43200']) assert.ok(cookie.includes(part), part);
  const stored = await env.DB.prepare('SELECT who, at FROM admin_attempts').all();
  assert.equal(stored.results.length, 1);
  assert.ok(!JSON.stringify(stored.results).includes('203.0.113.9'), 'the address itself is not stored');
});

test('eight failures from one address close the door for 15 minutes', async () => {
  const env = await environment();
  for (let i = 0; i < 8; i += 1) {
    const r = await handleAdmin(request('dang-nhap', { method: 'POST', form: { user: 'caramos', password: `sai ${i}` } }), env,
      'dang-nhap', NOW);
    assert.equal(r.status, 401);
  }
  const blocked = await handleAdmin(request('dang-nhap', { method: 'POST', form: { user: 'caramos', password: PASSWORD } }), env,
    'dang-nhap', NOW);
  assert.equal(blocked.status, 429);
  const other = await handleAdmin(request('dang-nhap', { method: 'POST', ip: '198.51.100.7',
    form: { user: 'caramos', password: PASSWORD } }), env, 'dang-nhap', NOW);
  assert.equal(other.status, 303, 'another address can still sign in');
  const later = await handleAdmin(request('dang-nhap', { method: 'POST', form: { user: 'caramos', password: PASSWORD } }), env,
    'dang-nhap', new Date(NOW.getTime() + 16 * 60 * 1000));
  assert.equal(later.status, 303);
});

test('a POST from another site is refused, signed in or not', async () => {
  const env = await environment();
  const cookie = await signIn(env);
  for (const origin of ['https://evil.example', null]) {
    const r = await handleAdmin(request('luu', { method: 'POST', cookie, origin, form: { level: 'info', title_vi: 'x', body_vi: 'y' } }),
      env, 'luu', NOW);
    assert.equal(r.status, 403);
  }
  assert.equal((await env.DB.prepare('SELECT COUNT(*) AS n FROM notices').first()).n, 0);
});

test('a browser\'s own form counts by Sec-Fetch-Site, even with "Origin: null"; other sites stay out', async () => {
  const env = await environment();
  // What Chrome sent from a page with the old no-referrer policy (still open in a tab after the fix).
  const browser = await handleAdmin(request('dang-nhap', { method: 'POST', origin: 'null', fetchSite: 'same-origin',
    form: { user: 'caramos', password: PASSWORD } }), env, 'dang-nhap', NOW);
  assert.equal(browser.status, 303);
  const cookie = cookieValue(browser.headers.get('Set-Cookie'));
  const saved = await handleAdmin(request('luu', { method: 'POST', cookie, origin: ORIGIN, fetchSite: 'same-origin',
    form: { level: 'info', title_vi: 'x', body_vi: 'y' } }), env, 'luu', NOW);
  assert.equal(saved.status, 303);
  for (const [origin, fetchSite] of [['https://evil.example', 'cross-site'], ['null', 'cross-site'],
    ['https://apps.vietnamlinuxfamily.net', 'same-site'], [ORIGIN, 'cross-site'], [null, 'none']]) {
    const r = await handleAdmin(request('luu', { method: 'POST', cookie, origin, fetchSite,
      form: { level: 'info', title_vi: 'z', body_vi: 'z' } }), env, 'luu', NOW);
    assert.equal(r.status, 403, `${origin} ${fetchSite}`);
  }
  assert.equal((await env.DB.prepare('SELECT COUNT(*) AS n FROM notices').first()).n, 1);
});

test('without a session: the sign-in form, and nothing is changed', async () => {
  const env = await environment();
  const r = await handleAdmin(request('luu', { method: 'POST', form: { level: 'info', title_vi: 'x', body_vi: 'y' } }), env, 'luu', NOW);
  assert.equal(r.status, 303);
  assert.equal(r.headers.get('Location'), '/quan-tri');
  assert.equal((await env.DB.prepare('SELECT COUNT(*) AS n FROM notices').first()).n, 0);
  const form = await handleAdmin(request('moi'), env, 'moi', NOW);
  assert.match(await form.text(), /Đăng nhập/);
});

test('write, list, edit, turn off and delete a notice', async () => {
  const env = await environment();
  const cookie = await signIn(env);
  const fields = { level: 'critical', title_vi: 'Máy kẹt cập nhật', body_vi: 'Bấm Cập nhật trong Trung tâm cập nhật.',
    max_version: '1.5.1', condition: 'update-waiting', active: '1' };
  const saved = await handleAdmin(request('luu', { method: 'POST', cookie, form: fields }), env, 'luu', NOW);
  assert.equal(saved.status, 303);
  assert.equal(saved.headers.get('Location'), '/quan-tri?da-luu=1');
  const list = await (await handleAdmin(new Request(`${ORIGIN}/quan-tri?da-luu=1`, { headers: { Cookie: `${COOKIE}=${cookie}` } }),
    env, '', NOW)).text();
  assert.match(list, /Đã lưu thông báo #1/);
  assert.match(list, /Máy kẹt cập nhật/);
  assert.match(list, /bản 1\.5\.1 trở về trước · Máy có bản cập nhật chưa cài/);
  assert.match(list, /Chưa có bản tiếng Anh/);
  const edit = await (await handleAdmin(request('sua/1', { cookie }), env, 'sua/1', NOW)).text();
  assert.match(edit, /value="Máy kẹt cập nhật"/);
  assert.match(edit, /<option value="critical" selected>/);
  const bad = await handleAdmin(request('luu', { method: 'POST', cookie, form: { ...fields, id: '1', title_vi: '' } }), env, 'luu', NOW);
  assert.equal(bad.status, 200);
  assert.match(await bad.text(), /Cần tiêu đề tiếng Việt/);
  const updated = await handleAdmin(request('luu', { method: 'POST', cookie, form: { ...fields, id: '1', title_vi: 'Đã sửa' } }), env,
    'luu', NOW);
  assert.equal(updated.status, 303);
  assert.equal((await env.DB.prepare('SELECT title_vi FROM notices WHERE id = 1').first()).title_vi, 'Đã sửa');
  await handleAdmin(request('bat-tat', { method: 'POST', cookie, form: { id: '1' } }), env, 'bat-tat', NOW);
  assert.equal((await env.DB.prepare('SELECT active FROM notices WHERE id = 1').first()).active, 0);
  const missing = await handleAdmin(request('xoa', { method: 'POST', cookie, form: { id: '9' } }), env, 'xoa', NOW);
  assert.equal(missing.status, 404);
  await handleAdmin(request('xoa', { method: 'POST', cookie, form: { id: '1' } }), env, 'xoa', NOW);
  assert.equal((await env.DB.prepare('SELECT COUNT(*) AS n FROM notices').first()).n, 0);
  const out = await handleAdmin(request('dang-xuat', { method: 'POST', cookie }), env, 'dang-xuat', NOW);
  assert.match(out.headers.get('Set-Cookie'), new RegExp(`^${COOKIE}=; Path=/quan-tri; Max-Age=0`));
});

test('what people typed is shown as text, never as HTML', async () => {
  const env = await environment();
  const cookie = await signIn(env);
  await handleAdmin(request('luu', { method: 'POST', cookie, form: { level: 'info', title_vi: '<script>alert(1)</script>',
    body_vi: '"><img src=x onerror=alert(1)>', active: '1' } }), env, 'luu', NOW);
  const list = await (await handleAdmin(request('', { cookie }), env, '', NOW)).text();
  assert.ok(!list.includes('<script>alert(1)</script>'));
  assert.ok(list.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(!list.includes('<img src=x'));
});

// ---------------------------------------------------------------------------------------------------------------------
// Tỷ lệ phát hành (server/rollout.js)

async function rolloutRows(env) {
  return {
    rows: (await env.DB.prepare('SELECT release, percent, changed_by, changed_at FROM rollout ORDER BY release').all()).results,
    changes: (await env.DB.prepare('SELECT release, old_percent, new_percent, changed_by FROM rollout_changes ORDER BY id').all()).results,
  };
}

test('the percentages: what a number does, set, change, stop, with who and when', async () => {
  const env = await environment();
  const cookie = await signIn(env);
  const empty = await (await handleAdmin(request('', { cookie }), env, '', NOW)).text();
  assert.match(empty, /<section id="ty-le"[^>]*>\s*<h2>Tỷ lệ phát hành<\/h2>/);
  assert.match(empty, /0% là dừng/);
  assert.match(empty, /100% là mọi máy/);
  assert.match(empty, /Bản không có dòng nào ở đây là 100%/);
  assert.match(empty, /<form class="card" method="post" action="\/quan-tri\/ty-le\/luu">/);
  const saved = await handleAdmin(request('ty-le/luu', { method: 'POST', cookie, form: { release: '1.7.0.2', percent: '5' } }), env,
    'ty-le/luu', NOW);
  assert.equal(saved.status, 303);
  assert.equal(saved.headers.get('Location'), '/quan-tri?ty-le=1.7.0.2#ty-le');
  const later = new Date(NOW.getTime() + 5 * 60 * 1000);
  await handleAdmin(request('ty-le/luu', { method: 'POST', cookie, form: { release: '1.7.0.2', percent: '25' } }), env, 'ty-le/luu', later);
  await handleAdmin(request('ty-le/luu', { method: 'POST', cookie, form: { release: '1.7.0~test5', percent: '0' } }), env, 'ty-le/luu', later);
  assert.deepEqual(await rolloutRows(env), {
    rows: [{ release: '1.7.0.2', percent: 25, changed_by: 'caramos', changed_at: '2026-11-27T02:05:00Z' },
      { release: '1.7.0~test5', percent: 0, changed_by: 'caramos', changed_at: '2026-11-27T02:05:00Z' }],
    changes: [{ release: '1.7.0.2', old_percent: null, new_percent: 5, changed_by: 'caramos' },
      { release: '1.7.0.2', old_percent: 5, new_percent: 25, changed_by: 'caramos' },
      { release: '1.7.0~test5', old_percent: null, new_percent: 0, changed_by: 'caramos' }],
  });
  const list = await (await handleAdmin(new Request(`${ORIGIN}/quan-tri?ty-le=1.7.0.2`, { headers: { Cookie: `${COOKIE}=${cookie}` } }),
    env, '', later)).text();
  // Inside the section: the browser scrolls to #ty-le, and on a phone what stands above it is out of sight.
  assert.match(list, /<section id="ty-le">\s*<h2>Tỷ lệ phát hành<\/h2>\s*<div class="card ok">Đã lưu: bản 1\.7\.0\.2 ở 25%/);
  assert.match(list, /1\.7\.0~test5/);
  assert.match(list, /Đổi lần cuối: caramos, 2026-11-27 09:05 \(giờ Việt Nam\)/);
  // A row that is not stopped has a button that stops it.
  assert.match(list, /name="release" value="1\.7\.0\.2"><input type="hidden" name="percent" value="0"><button class="danger" type="submit">Dừng: đặt 0%<\/button>/);
  assert.match(list, /href="\/quan-tri\/ty-le\/xoa\?ban=1\.7\.0\.2"/);
  assert.match(list, /<h3>Thay đổi gần đây<\/h3>/);
  assert.match(list, /<td>2026-11-27 09:05<\/td><td>1\.7\.0\.2<\/td><td>5%<\/td><td>25%<\/td><td>caramos<\/td>/);
  assert.match(list, /<td>2026-11-27 09:00<\/td><td>1\.7\.0\.2<\/td><td>chưa có<\/td><td>5%<\/td><td>caramos<\/td>/);
});

test('the percentages: an empty field, -1, 101, 5.5 and a Debian revision are refused, and nothing is stored', async () => {
  const env = await environment();
  const cookie = await signIn(env);
  for (const [release, percent, error] of [['1.7.0.2', '', /Cần nhập tỷ lệ/], ['1.7.0.2', '   ', /Cần nhập tỷ lệ/],
    ['1.7.0.2', '-1', /số nguyên từ 0 đến 100/], ['1.7.0.2', '101', /số nguyên từ 0 đến 100/], ['1.7.0.2', '5.5', /số nguyên từ 0 đến 100/],
    ['1.7.0-0caramos1', '5', /Bản &quot;1\.7\.0-0caramos1&quot; không đúng dạng/], ['', '5', /Cần nhập bản/]]) {
    const response = await handleAdmin(request('ty-le/luu', { method: 'POST', cookie, form: { release, percent } }), env, 'ty-le/luu', NOW);
    assert.equal(response.status, 400, `${release} ${percent}`);
    const html = await response.text();
    assert.match(html, error, `${release} ${percent}`);
    // What was typed stays in the form.
    assert.ok(html.includes(`value="${release.replace(/"/g, '&quot;')}"`), release);
  }
  const missingField = await handleAdmin(request('ty-le/luu', { method: 'POST', cookie, form: { release: '1.7.0.2' } }), env, 'ty-le/luu', NOW);
  assert.equal(missingField.status, 400);
  assert.deepEqual(await rolloutRows(env), { rows: [], changes: [] });
});

test('deleting a row asks first, says that it opens the release, and is listed', async () => {
  const env = await environment();
  const cookie = await signIn(env);
  await handleAdmin(request('ty-le/luu', { method: 'POST', cookie, form: { release: '1.7.0.2', percent: '0' } }), env, 'ty-le/luu', NOW);
  const question = await handleAdmin(new Request(`${ORIGIN}/quan-tri/ty-le/xoa?ban=1.7.0.2`, { headers: { Cookie: `${COOKIE}=${cookie}` } }),
    env, 'ty-le/xoa', NOW);
  assert.equal(question.status, 200);
  const html = await question.text();
  assert.match(html, /Xóa dòng này thì mọi máy đều nhận bản 1\.7\.0\.2\. Muốn dừng thì đặt 0%\./);
  assert.match(html, /<form class="inline" method="post" action="\/quan-tri\/ty-le\/xoa"><input type="hidden" name="release" value="1\.7\.0\.2">/);
  assert.equal((await rolloutRows(env)).rows.length, 1, 'asking deletes nothing');
  for (const missing of ['ty-le/xoa?ban=1.7.0.9', 'ty-le/xoa?ban=%3Cb%3E', 'ty-le/xoa']) {
    const r = await handleAdmin(new Request(`${ORIGIN}/quan-tri/${missing}`, { headers: { Cookie: `${COOKIE}=${cookie}` } }), env, 'ty-le/xoa', NOW);
    assert.equal(r.status, 404, missing);
  }
  const later = new Date(NOW.getTime() + 60 * 1000);
  const deleted = await handleAdmin(request('ty-le/xoa', { method: 'POST', cookie, form: { release: '1.7.0.2' } }), env, 'ty-le/xoa', later);
  assert.equal(deleted.status, 303);
  assert.equal(deleted.headers.get('Location'), '/quan-tri?da-xoa-ty-le=1.7.0.2#ty-le');
  assert.deepEqual(await rolloutRows(env), { rows: [], changes: [
    { release: '1.7.0.2', old_percent: null, new_percent: 0, changed_by: 'caramos' },
    { release: '1.7.0.2', old_percent: 0, new_percent: null, changed_by: 'caramos' }] });
  const list = await (await handleAdmin(new Request(`${ORIGIN}/quan-tri?da-xoa-ty-le=1.7.0.2`, { headers: { Cookie: `${COOKIE}=${cookie}` } }),
    env, '', later)).text();
  assert.match(list, /<h2>Tỷ lệ phát hành<\/h2>\s*<div class="card ok">Đã xóa dòng của bản 1\.7\.0\.2: mọi máy đều nhận bản này\./);
  assert.match(list, /<td>2026-11-27 09:01<\/td><td>1\.7\.0\.2<\/td><td>0%<\/td><td>đã xóa: 100%<\/td><td>caramos<\/td>/);
  const again = await handleAdmin(request('ty-le/xoa', { method: 'POST', cookie, form: { release: '1.7.0.2' } }), env, 'ty-le/xoa', later);
  assert.equal(again.status, 404);
});

test('the percentages: without a session nothing changes; a row of the upload command says so', async () => {
  const env = await environment();
  const r = await handleAdmin(request('ty-le/luu', { method: 'POST', form: { release: '1.7.0.2', percent: '0' } }), env, 'ty-le/luu', NOW);
  assert.equal(r.status, 303);
  assert.equal(r.headers.get('Location'), '/quan-tri');
  const ask = await handleAdmin(request('ty-le/xoa'), env, 'ty-le/xoa', NOW);
  assert.match(await ask.text(), /Đăng nhập/);
  const forged = await handleAdmin(request('ty-le/luu', { method: 'POST', origin: 'https://evil.example', form: { release: '1.7.0.2', percent: '100' } }),
    env, 'ty-le/luu', NOW);
  assert.equal(forged.status, 403);
  assert.deepEqual(await rolloutRows(env), { rows: [], changes: [] });
  await env.DB.prepare("INSERT INTO rollout (release, percent, changed_by, changed_at) VALUES ('1.7.0.3', 5, 'lệnh tải lên', '2026-11-27T01:00:00Z')").run();
  const cookie = await signIn(env);
  const list = await (await handleAdmin(request('', { cookie }), env, '', NOW)).text();
  assert.match(list, /Đổi lần cuối: lệnh tải lên, 2026-11-27 08:00/);
});

test('without the table of percentages the notices still work, and the page says what is wrong', async () => {
  const env = await environment(['0004_notices.sql']);
  const cookie = await signIn(env);
  const page = await handleAdmin(request('', { cookie }), env, '', NOW);
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /Không đọc được tỷ lệ phát hành/);
  // caramos-ota waits at most 14 days for an answer, so the page may not promise that nobody takes the release.
  assert.match(html, /không quá 14 ngày/);
  assert.match(html, /Các thông báo/);
  const saved = await handleAdmin(request('ty-le/luu', { method: 'POST', cookie, form: { release: '1.7.0.2', percent: '0' } }), env, 'ty-le/luu', NOW);
  assert.equal(saved.status, 503);
  assert.match(await saved.text(), /Chưa lưu được/);
  const deleted = await handleAdmin(request('ty-le/xoa', { method: 'POST', cookie, form: { release: '1.7.0.2' } }), env, 'ty-le/xoa', NOW);
  assert.equal(deleted.status, 503);
  assert.match(await deleted.text(), /Chưa xóa được/);
});
