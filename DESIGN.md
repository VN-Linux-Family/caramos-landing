# Landing design rules

The rules the home page and its detail pages follow since the rebuild of 2/12/2026 (caramos-landing PR #5). Read
this before adding a section or a page, so the site stays one system instead of a patchwork.

## Decisions from the owner (2/12/2026)

- The home page is a showcase. Details live on their own pages, nothing is deleted: a part on the home page says one
  thing and links to the page that holds the rest. A new feature (game optimisation, for example) goes onto its
  part's page; the home page changes only if it becomes that part's headline.
- White page, green as the accent. Depth comes from one dark green part, the download band, and pale circles with
  dashed rings (the orbit around the starfruit). No other decoration.
- Be Vietnam Pro only (weights 400, 600, 800 are self-hosted).
- The starfruit stays as it is: the logo's star as an amber outline, its five seeds, an amber dot running along its
  edge, and the parts of CaramOS circling it.
- Diagrams are drawn in HTML and SVG, not screenshots. Real screenshots stay, smaller, beside or under them.

## Tokens

| Token | Value | Use |
|---|---|---|
| `--paper` | #ffffff | page |
| `--mist` | #f3f6f1 | pale panels, soft circles, the "Và còn nữa" band |
| `--ink`, `--ink-2` | #15291d, #4b5c51 | text, secondary text |
| `--green`, `--green-deep` | #1f5135, #12321f | buttons, diagram hubs, the dark part and the download band |
| `--khe-green` | #2b7a4b | accent words in headings, icons, hover |
| `--amber`, `--amber-ink` | #f9a825, #8a5a00 | the starfruit, the moving dot, the main download button, numbers |
| `--line`, `--line-strong` | #d7dfd4, #b4c3b1 | borders, diagram wires |

Type sizes: 12.5, 13.5, 14.5, 16, 18, 22, 28–44 (block headings), 34–62 (section headings), 46–96 (H1). Body text is
16–19 px with a line height of 1.55–1.65.

## Building blocks

- **Part** (Showcase.jsx): number and name, H2 with green words (`Accent`), one or two sentences, one outline
  button to its page, then the diagram. Tones: plain, `soft` (pale circle and dashed ring), `dark`. `split` puts the
  heading left and the diagram or picture right. An optional small screenshot (`thumb`) overlaps the diagram's
  bottom right corner, over its padding only.
- **Boards** (Khe.jsx, boards.js): TypingBoard, FlowBoard (steps, detour, loop), FanBoard (pair, broadcast,
  converge), DriverBoard, ConvertBoard, LabBoard, VersionStrip. Their words and steps are data in
  `khe-content.js`. React renders the finished state; the animation runs only while the board is on screen and not
  at all with reduced motion. One moving thing per view.
- **Detail page** (DetailPage.jsx): breadcrumb, H1 with green words, lead, then the blocks the home page used to
  carry (`Feature`, `Printers`, `Upgrade`, `ReleaseNotes`, `Questions`, `Community`…), word for word from
  `content.js`.

## Rules

- Write the Vietnamese first, as people say it; write the English from it. Every fact comes from `content.js` or the
  release notes.
- One primary button per view (amber). Others are outline buttons. No "→" links, no pills, no emoji, no card kits
  with heavy shadows, no gradients except the soft circles.
- Animate only transform, opacity and SVG positions; pause off screen; respect `prefers-reduced-motion`.
- Every page: its own title, description, canonical, hreflang, BreadcrumbList; FAQPage only for questions that are
  visible on that page. Add new pages to `routes.js`, `scripts/prerender.mjs` (keywords, preload, sitemap) and the
  footer links.
- Keep old anchors working: a part that took over a former home section carries its old id as an anchor.
- Check before showing: 1440, 1100, 760, 390 and 360 px with no element beyond the viewport, no console or
  hydration error, screenshots read top to bottom.
