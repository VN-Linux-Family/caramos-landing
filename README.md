# CaramOS Landing Page

Vite + React bilingual landing page for CaramOS, ready for Cloudflare Pages.

- Default language: Vietnamese
- Secondary language: English
- Stack: Vite, React, vanilla CSS

## Pages

Every page is rendered to HTML at build time (`scripts/prerender.mjs`) and hydrated in the browser. The list of pages
is `src/routes.js`, which both sides read:

| Path | Page |
|---|---|
| `/`, `/en/` | home page |
| `/giao-duc/`, `/en/education/` | schools (Education) |
| `/doanh-nghiep/`, `/en/business/` | companies (Business, in testing) |
| `/may-in/`, `/en/printers/` | printers (Canon CAPT drivers in Driver Check, other printers, Print Queue); words in `src/printers-content.js` |
| `/app-center/`, `/en/app-center/` | the App Center; words in `src/appcenter-content.js`. The apps on its shelf (`src/app-shelf-data.json`, `public/assets/apps/`) are made by `python3 scripts/app-shelf.py` from an App Center checkout: run it again after an App Center release |
| `/huong-dan/cap-nhat/`, `/en/guide/updates/` | when a computer does not get the new CaramOS; the text is Markdown in `src/guides/` |
| `/linux-mint/`, `/en/linux-mint/` | turning a Linux Mint 22 computer into CaramOS. Closed (404) until `CONVERT` in `src/convert-content.js` is `'open'`; the version, address and SHA-256 of the file are in the same place |
| `/support/` | donations |

- Every word is in `src/content.js` (`copy.vi`, `copy.en`); the components are in `src/App.jsx`.
- The contact forms of Education and Business open an email to `links.contactEmail` in `src/content.js`.
  Nothing is stored and no other service is involved.

## Sửa sơ đồ

Sơ đồ ở trang Giáo dục, Doanh nghiệp, Chữ ký số và Máy in vẽ từ dữ liệu trong `src/diagrams.js`, không có ảnh nào. Sửa chữ, thêm ô hay dời
ô đều chỉ sửa tệp này. Cùng dữ liệu đó hiện thành hình SVG trên màn hình rộng, và thành danh sách trên điện thoại (dưới
860 px) và cho trình đọc màn hình.

Mỗi sơ đồ (`education`, `business`, `signing`, `printers`) gồm:

- `size: [rộng, cao]`: khung vẽ, tính theo đơn vị của sơ đồ; hình tự co giãn theo trang. Ô đặt ra ngoài khung thì tăng
  số này.
- `groups`: vùng nền xanh nhạt, nhãn ở góc trái trên: `{ id, x, y, w, h, label: { vi, en } }`.
- `nodes`: các ô: `{ id, x, y, w, title: { vi, en }, lines: { vi: [...], en: [...] } }`.
  - Chiều cao tự tính theo số dòng.
  - Chữ không tự xuống dòng: mỗi chuỗi trong `lines` là một dòng. Tiêu đề hai dòng thì viết `title: { vi: ['…', '…'] }`.
  - Thêm nếu cần: `group: 'id-của-vùng'` (ô nằm trong vùng), `tone: 'strong'` (ô xanh đậm), `tone: 'start'` (ô đọc trước,
    viền xanh), `tone: 'note'` (ô ghi chú nền nhạt, không viền), `tone: 'outside'` (viền nét đứt, phần mềm của bên ngoài), `tone: 'no'` (nền vàng nhạt, việc chưa làm được), `stack: 2` (hai lớp phía
    sau, nghĩa là nhiều máy), `list: true` (mỗi dòng là một mục riêng; bản danh sách sẽ liệt kê từng mục).
- `edges`: mũi tên: `{ from, to, label: { vi: [...], en: [...] } }`. `from`, `to` là `id` của một ô hay một vùng.
  - Hai ô nằm đối diện nhau (cùng hàng hoặc cùng cột) thì mũi tên tự kẻ thẳng.
  - Thêm nếu cần: `both: true` (hai chiều), `shift: 16` (dời mũi tên sang bên, khi có hai mũi tên giữa cùng hai ô),
    `via: [[x, y]]` (điểm gấp, cho mũi tên đi vòng), `side: 'below'` hay `side: 'left'` (nhãn dưới mũi tên ngang, bên
    trái mũi tên dọc), `leg: 1` (chọn đoạn đặt nhãn), `dy: -10` (nhích nhãn lên xuống).
- `outline`: thứ tự các ô và vùng trong bản danh sách.

Ví dụ:

- **Sửa chữ:** đổi chuỗi trong `title` hay `lines`, cả `vi` lẫn `en`.
- **Dời một ô:** đổi `x`, `y`. Mũi tên nối với ô đó tự đi theo; mũi tên có `via` thì sửa cả điểm gấp.
- **Thêm một ô và một mũi tên** vào sơ đồ Giáo dục, ví dụ một ô Kiểm tra driver bên dưới ô Bản Xfce:

  ```js
  // trong diagrams.education.nodes
  {
    id: 'driver-check', x: 636, y: 580, w: 300,
    title: { vi: 'Kiểm tra driver', en: 'Driver Check' },
    lines: { vi: ['chạy thử từ USB trước khi cài'], en: ['try from USB before installing'] },
  },
  // trong diagrams.education.edges
  { from: 'driver-check', to: 'xfce', side: 'left', label: { vi: ['báo máy chạy được không'], en: ['says whether it works'] } },
  ```

  Ô mới nằm dưới đáy khung cũ, nên tăng `size` thành `[960, 680]`. Nhãn đặt bên trái (`side: 'left'`) vì bên phải mũi
  tên không đủ chỗ trước mép khung; `yarn build` sẽ báo nếu quên.

Sau khi sửa, chạy `yarn build`. Dòng nào có vẻ dài hơn ô, hay nhãn nào tràn khung, bản build in ra `warning: diagram …`
(con số chỉ ước lượng, nên vẫn nhìn lại bằng mắt). Xem bằng `npx vite preview --port 4317 --host 127.0.0.1`, cả màn
hình rộng lẫn màn hình dưới 860 px.

## Local development

```bash
yarn install
yarn dev
```

## The rollout percentages

`GET /api/rollout?release=1.7.0.2` tells a computer at how many percent a CaramOS release is open (`server/rollout.js`,
table in `migrations/0008_rollout.sql`). The numbers are set at `/quan-tri`, section Tỷ lệ phát hành: 0 stops a
release, a release without a row is open to every computer. When the database fails, the answer is 503, never a
made-up number.

0% is always saved. Any other number, and a deletion, only while the release still has the number that the page was
opened with; otherwise nothing is changed and the page shows the number now. A change sent after the session has ended
is not saved, and the page says so after signing in. The page shows at most 50 rows changed by people and 50 of the
upload command; one that is not shown can still be stopped with the form.

`POST /api/rollout` is for the upload command of a handover release. It can only create a 5% row for a release that has
none, and needs the secret `ROLLOUT_TOKEN` (at least 32 characters, for example from `openssl rand -hex 32`, in no
other use). Without the secret every POST answers 401.

To try it on your own computer, make a `.dev.vars` with test values (it is not in git), then:

```bash
npx wrangler d1 migrations apply caramos-dong-hanh --local
yarn dev:api
```

`--local` is a database in the folder `.wrangler`, not the real one. `.dev.vars` needs `STATS_KEY`, `ADMIN_USER`,
`ADMIN_PASSWORD_HASH` (`node scripts/admin-password.mjs`), `ADMIN_SESSION_SECRET` (at least 32 characters) and
`ROLLOUT_TOKEN`; put the hash in single quotes, because it contains `$`.

## CaramOS 2 beside CaramOS 1.7 (prepared, switched off)

Everything here is off until it is switched on; plan-m27/site-report.md of the CaramOS 1.7 work has the order of the days.

- `migrations/0009_notice_audience.sql`, `0010_two_lines.sql`: new columns and tables only. Apply them before the code
  is deployed (see Database migrations). Either order works (`server/migration-order.test.mjs`): without them the daily
  count still counts every computer and a notice for all computers is saved; only the offer answers 503, which every
  caramos-ota takes as closed, and a notice with an audience cannot be saved. Today's code works on the migrated
  database as before.
- `POST /api/active` also takes `series`, `up` (the codes of the daily look before an upgrade) and `upgrade` (how an
  upgrade ended), from the caramos-ota of 1.x that brings the invitation to CaramOS 2 (not 1.7.0.3). The statistics page shows them in "CaramOS 1.x và 2.x" once a computer
  has sent one.
- `GET /api/upgrade-offer?to=2` (`server/offer.js`), set at `/quan-tri`, section Lời mời lên CaramOS 2. **No row means
  off**, the opposite of a rollout row.
- Notices: the form fills the version bounds of one line (1.x up to 1.999, 2.x from 2.0), and an audience (`up-ready`,
  `up-blocked`, `up-byhand`, `upgraded`) that older computers leave out. `server/old-computers.test.mjs` proves both with
  what the caramos-ota of each release does (`scripts/old-computers.py` makes `server/fixtures/old-computers.json`).
- `/tai/1.7/<edition>` (`server/lines.js`): 404 until `KEPT['1.7'].version` is set on the day of 2.0.
- The guide `/huong-dan/len-caramos-2/` (`src/upgrade-content.js`, `src/guides/upgrade.*.md`): `UPGRADE = 'closed'`.

## Production build

```bash
yarn build
yarn preview
```

## Cloudflare Pages deploy

This project includes `wrangler.json` for Cloudflare Pages.

Recommended Pages settings:

- Framework preset: `Vite`
- Build command: `yarn build`
- Build output directory: `dist`
- Install command: `yarn install --frozen-lockfile`
- Root directory: repository root of this landing project
- Node.js version: `20`

### Deploy from Cloudflare Dashboard

1. Push this landing project to GitHub.
2. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
3. Connect the GitHub repository.
4. Use the settings above and deploy.

### Deploy from CLI

```bash
yarn build
npx wrangler pages deploy dist --project-name caramos-landing
```

### Database migrations

Apply a new migration to a database before the code that reads it is deployed there. First look at what the database
says it has:

```bash
npx wrangler d1 migrations list caramos-dong-hanh --remote
```

If only the new file is listed, run `npx wrangler d1 migrations apply caramos-dong-hanh --remote`. If older files that
are in use are listed too, they were applied by hand: do not run `apply`, which would run them again. Run the one new
file instead, for example `npx wrangler d1 execute caramos-dong-hanh --remote --file migrations/0008_rollout.sql`.

### Previews and their database

A preview must not use the real database: reports sent to it would count as real computers, and a percentage set there
would be the real one. In `wrangler.json`, `env.preview.d1_databases` replaces the list of the top level for previews.
It is empty for now, so **a preview has no database**: `/api/rollout` answers 503, `/quan-tri` and `/thong-ke/…` answer
404, and nothing is stored. Wrangler warns that `DB` is missing in `env.preview`; that is meant. Do not delete
`env.preview`: without it a preview gets the real database again. `yarn test` checks this.

To give previews a database of their own (needs the Cloudflare account):

1. Create it, and copy the `database_id` that it prints:

   ```bash
   npx wrangler d1 create caramos-landing-preview
   ```

   If it offers to add the database to `wrangler.json`, say no: it would go to the top level.
2. Put it into `wrangler.json`, with the printed id:

   ```json
   "env": {
     "preview": {
       "d1_databases": [
         {
           "binding": "DB",
           "database_name": "caramos-landing-preview",
           "database_id": "<the printed id>",
           "migrations_dir": "migrations"
         }
       ]
     }
   }
   ```

   Then run `yarn test`.
3. Apply every migration to it:

   ```bash
   npx wrangler d1 migrations apply caramos-landing-preview --remote --env preview
   ```

4. Set the preview's own secrets, with values that are not the real ones: `STATS_KEY`, `ADMIN_USER`,
   `ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_SECRET`, `ROLLOUT_TOKEN`. **Without `--env preview` the command changes the
   real site's secret.**

   ```bash
   npx wrangler pages secret put STATS_KEY --project-name caramos-landing --env preview
   ```

5. Deploy the preview from a branch other than `main`:

   ```bash
   yarn build
   npx wrangler pages deploy dist --project-name caramos-landing --branch caramos-1.7-rollout
   ```

6. **Before anything is sent to it,** open `/thong-ke/<the preview's key>` on the preview. It must show no downloads and
   no computers. If it shows the real numbers, it uses the real database: stop.

A program that checks the preview cannot sign in, so the preview must open without a login page (Cloudflare Access) in
front of it.
