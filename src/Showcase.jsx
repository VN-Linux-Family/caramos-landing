import React from 'react';
import { VERSION, copy, dailyPhoto, sizeOf } from './content.js';
import { pathOf } from './routes.js';
import {
  Header, Footer, Hero, Backing, Editions, Download, Questions, SvgIcon,
} from './App.jsx';
import {
  Accent, TypingBoard, FlowBoard, FanBoard, DriverBoard, LabBoard, VersionStrip,
} from './Khe.jsx';
import { kheCopy } from './khe-content.js';
import './showcase.css';

// The home page as a showcase (owner, 2/12/2026: "trang trưng bày", details on their own pages, nothing deleted).
// After the hero and the Unikorn band, one part per part of CaramOS: its number and name, a heading with green words,
// one or two sentences, the animated diagram, sometimes a small real screenshot, and a link to the page that holds
// the details. Then small cards to the features page, the editions and the download, quick answers and the community.
// Old anchors (#printers, #ota, #release-notes, #features…) still land on the part that now leads to their content.

// The questions the home page keeps, by position in content.js faq.items (the FAQ page has them all): cost, slow
// computers, Zalo, trying first, replacing Windows, Word and Excel. scripts/prerender.mjs uses the same list.
export const HOME_FAQ = [1, 2, 5, 7, 11, 13];

function Part({ id, anchors = [], part, title, lead, href, cta, board, thumb, tone, split, lang }) {
  return <section className={`part${tone ? ` is-${tone}` : ''}${split ? ' is-split' : ''}`} id={id} aria-labelledby={`${id}-title`}>
    {anchors.map((anchor) => <span key={anchor} id={anchor} className="part-anchor" aria-hidden="true" />)}
    <div className="part-in">
      <header className="part-head">
        <div>
          <p className="khe-label"><span className="khe-seed" aria-hidden="true" /><span className="khe-label-n">{part.num}</span>{part.name}</p>
          <h2 id={`${id}-title`}><Accent text={title} lang={lang} /></h2>
        </div>
        <div className="part-side">
          <p className="part-lead">{lead}</p>
          <a className="btn btn-outline part-link" href={href}>{cta}</a>
        </div>
      </header>
      {(board || thumb) && <div className="part-stage">
        {board}
        {thumb && <figure className="part-thumb">
          <img src={thumb[0]} alt={thumb[1]} {...(thumb[2] ? { width: thumb[2], height: thumb[3] } : sizeOf(thumb[0]))} loading="lazy" decoding="async" />
        </figure>}
      </div>}
    </div>
  </section>;
}

// Small cards to the features page, each with its own screenshot.
function More({ t, lang }) {
  const s = t.showcase;
  const byId = Object.fromEntries([...t.features, ...t.whatsNew.blocks].map((feature) => [feature.id, feature]));
  const firstSentence = (text) => text.split(/(?<=\.)\s/)[0];
  const pictureOf = (media) => (media.type === 'duo' ? media.items[0].slice(0, 2) : media.main);
  const features = pathOf('featuresPage', lang);
  // [title, text, [src, alt], href, wide]: a wide picture (the taskbar) is shown whole rather than cropped.
  const cards = [
    ...['control-center', 'island-dock', 'lunar', 'look'].map((id) => [byId[id].title, firstSentence(byId[id].lead), pictureOf(byId[id].media), `${features}#feature-${id}`, byId[id].media.type === 'wide']),
    [t.daily.title, firstSentence(t.daily.text), [dailyPhoto.srcSmall, t.daily.alt], `${features}#hinh-nen`],
    [t.galleryTitle, t.gallery[0][2], t.gallery[0].slice(0, 2), `${features}#gallery`],
  ];
  return <section className="more" id="features" aria-labelledby="more-title">
    {['feature-control-center', 'feature-island-dock', 'feature-lunar', 'feature-look'].map((anchor) => <span key={anchor} id={anchor} className="part-anchor" aria-hidden="true" />)}
    <div className="more-in">
      <header className="more-head">
        <h2 id="more-title"><Accent text={s.moreTitle} lang={lang} /></h2>
        <p>{s.moreLead}</p>
      </header>
      <ul className="more-grid">
        {cards.map(([title, text, [src, alt], href, wide]) => <li key={href}>
          <a href={href}>
            <span className={`more-pic${wide ? ' is-wide' : ''}`}><img src={src} alt={alt} loading="lazy" decoding="async" /></span>
            <strong>{title}</strong>
            <span>{text}</span>
          </a>
        </li>)}
      </ul>
      <a className="btn btn-outline" href={features}>{s.moreLink}</a>
    </div>
  </section>;
}

// The community channels in one row, and the way to the community page.
function CommunityStrip({ t, lang }) {
  return <section className="section community-strip" id="ecosystem" aria-labelledby="community-strip-title">
    <span id="opensource" className="part-anchor" aria-hidden="true" />
    <header className="section-head is-khe">
      <div><h2 id="community-strip-title"><Accent text={t.communityTitle} lang={lang} /></h2></div>
      <p>{t.communityLead}</p>
    </header>
    <ul className="channel-list">
      {t.ecosystem.map(([icon, name, desc, meta, , url]) => <li key={name}>
        <a href={url}>
          <span className="channel-icon"><SvgIcon name={icon} /></span>
          <span className="channel-name">{name}</span>
          <span className="channel-meta">{meta}</span>
          <span className="channel-desc">{desc}</span>
        </a>
      </li>)}
    </ul>
    <a className="btn btn-outline community-more" href={pathOf('communityPage', lang)}>{t.showcase.communityMore}</a>
  </section>;
}

export function Showcase({ lang }) {
  const t = copy[lang];
  const s = t.showcase;
  const p = s.parts;
  const k = kheCopy[lang];
  const feature = (id) => [...t.features, ...t.whatsNew.blocks].find((item) => item.id === id);
  const update = feature('auto-update'), apps = feature('app-center'), driver = feature('driver-check'), help = feature('help');
  const { education: e, business: b } = t.orgs;
  const features = pathOf('featuresPage', lang);
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page="home" lang={lang} />
    <main id="main" className="home-main showcase">
      <Hero t={t} lang={lang} />
      <Backing t={t} lang={lang} />

      <Part id="go-tieng-viet" part={p.typing} lang={lang} title={t.typingHome.title} lead={t.typingHome.lead}
        href={pathOf('typing', lang)} cta={p.typing.cta} board={<TypingBoard lang={lang} />} />

      <Part id="tu-windows" anchors={['feature-windows-transfer', 'feature-windows-documents']} part={p.windows} lang={lang} tone="soft"
        title={p.windows.title} lead={p.windows.lead} href={pathOf('windowsPage', lang)} cta={p.windows.cta}
        board={<FanBoard data={k.fans.move} />} />

      <Part id="ung-dung" anchors={['feature-app-center']} part={p.apps} lang={lang} title={apps.title} lead={apps.lead}
        href={`${features}#feature-app-center`} cta={p.apps.cta} board={<FlowBoard data={k.flows.appCenter} />} />

      <Part id="driver-may-in" anchors={['feature-driver-check', 'printers']} part={p.hardware} lang={lang} split
        title={driver.title} lead={p.hardware.lead} href={pathOf('hardwarePage', lang)} cta={p.hardware.cta}
        board={<DriverBoard lang={lang} />} />

      <Part id="cap-nhat" anchors={['whats-new', 'feature-auto-update', 'ota', 'release-notes']} part={p.updates} lang={lang} tone="dark"
        title={update.title} lead={p.updates.lead} href={pathOf('updatesPage', lang)} cta={p.updates.cta}
        board={<><FlowBoard data={k.flows.update} latest={t.releaseNotes[0][0]} /><VersionStrip lang={lang} base={VERSION} notes={t.releaseNotes} /></>} />

      <Part id="school" part={p.school} lang={lang} title={e.title} lead={p.school.lead}
        href={pathOf('education', lang)} cta={e.link} board={<LabBoard lang={lang} />} thumb={e.image} />

      <Part id="business" part={p.business} lang={lang} tone="soft" title={b.title} lead={p.business.lead}
        href={pathOf('business', lang)} cta={b.link} board={<FanBoard data={k.fans.business} />} thumb={b.image} />

      <Part id="chu-ky-so" part={p.signing} lang={lang} split title={p.signing.title} lead={p.signing.lead}
        href={pathOf('signing', lang)} cta={p.signing.cta} thumb={t.signing.hero.image} />

      <Part id="ho-tro" anchors={['feature-help']} part={p.help} lang={lang} title={help.title} lead={help.lead}
        href={`${features}#feature-help`} cta={p.help.cta} board={<FlowBoard data={k.flows.help} />} />

      <More t={t} lang={lang} />
      <Editions t={t} lang={lang} />
      <Questions id="faq" title={t.faq.title} items={HOME_FAQ.map((index) => t.faq.items[index])} lang={lang}
        more={[s.faqMore, pathOf('faqPage', lang)]} />
      <CommunityStrip t={t} lang={lang} />
      <Download t={t} />
    </main>
    <Footer t={t} />
  </>;
}

