import React from 'react';
import { copy } from './content.js';
import { pathOf } from './routes.js';
import { Header, Footer, Facts, Questions, SectionHead, Shot, PagePain } from './App.jsx';
import { PartHero, PartSection } from './PartBlocks.jsx';
import './appcenter.css';

// Links to other projects' source code: plain links.
const external = { rel: 'noopener' };

// /app-center/ and /en/app-center/: the App Center 1.4. The hero shows a search without accents; then the developers'
// own builds, search, Ask for an app and Report this app, the sidebar sections that look after the whole computer,
// memory, the comparison with the other Linux app stores (dated, with its sources) and the questions. Words are in
// appcenter-content.js; the home page's App Center step, the menu and the footer link here.
//
// The Vietnamese page is shorter (AppCenterShort): one block per section of the App Center, the apps, the comparison in
// a few words per cell, the questions.
export function AppCenterPage({ lang }) {
  return copy[lang].appcenter.sections ? <AppCenterShort lang={lang} /> : <AppCenterLong lang={lang} />;
}

function AppCenterShort({ lang }) {
  const t = copy[lang];
  const p = t.appcenter;
  const a = p.anchors;
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page="appcenter" lang={lang} />
    <main id="main" className="page-main part-page appcenter">
      <PartHero h={p.hero} lang={lang} />
      {p.sections.map((block, index) => <PartSection key={block.id} block={block} flipped={index % 2 === 1} />)}
      <section className="section" id={p.apps.id} aria-labelledby={`${p.apps.id}-title`}>
        <SectionHead id={`${p.apps.id}-title`} title={p.apps.title} lead={p.apps.lead} />
        <AppGroups groups={p.apps.groups} />
        <p className="footnote">{p.apps.note}</p>
      </section>
      <Comparison id={a.compare} compare={p.compare} short />
      <Questions id={a.faq} title={p.faq.title} items={p.faq.items} ids={p.faq.ids} />
    </main>
    <Footer t={t} />
  </>;
}

function AppCenterLong({ lang }) {
  const t = copy[lang];
  const p = t.appcenter;
  const a = p.anchors;
  const download = `${pathOf('home', lang)}#download`;
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page="appcenter" lang={lang} />
    <main id="main" className="page-main appcenter">
      <section className="page-hero" aria-labelledby="page-title">
        <div className="page-hero-copy">
          <PagePain text={p.hero.pain} lang={lang} />
          <h1 id="page-title" className="page-title">{p.hero.title}</h1>
          <p className="page-lead">{p.hero.lead}</p>
          <div className="hero-actions is-single">
            <a className="btn btn-amber btn-large" href={download}><span>{p.hero.cta}</span></a>
            <a className="text-link" href={`#${a.compare}`}>{p.hero.link}</a>
          </div>
        </div>
        <figure className="page-hero-media hero-figure">
          <Shot image={p.hero.image} eager />
          <figcaption>{p.hero.caption}</figcaption>
        </figure>
        <Facts items={p.hero.facts} />
      </section>

      <section className="section" id={a.vendor} aria-labelledby={`${a.vendor}-title`}>
        <div className="page-split">
          <div>
            <h2 id={`${a.vendor}-title`} className="page-h2">{p.vendor.title}</h2>
            <p className="page-intro">{p.vendor.lead}</p>
          </div>
          <ul className="ticks">{p.vendor.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </div>
        <div className="ac-shots">{p.vendor.figures.map((figure) => <Figure key={figure[0]} figure={figure} />)}</div>
        <h3 className="ac-list-title">{p.vendor.listTitle}</h3>
        <AppGroups groups={p.vendor.groups} />
        <p className="footnote">{p.vendor.listNote}</p>
      </section>

      <section className="section band" id={a.search} aria-labelledby={`${a.search}-title`}>
        <div className="feature page-feature">
          <div className="feature-text">
            <h2 id={`${a.search}-title`} className="page-h2">{p.search.title}</h2>
            <p className="feature-lead">{p.search.lead}</p>
            <ul className="ticks">{p.search.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
          <Figure figure={[...p.search.image.slice(0, 2), p.search.caption, ...p.search.image.slice(2)]} />
        </div>
      </section>

      <section className="section" id={a.ask} aria-labelledby={`${a.ask}-title`}>
        <div className="page-split">
          <div>
            <h2 id={`${a.ask}-title`} className="page-h2">{p.ask.title}</h2>
            <p className="page-intro">{p.ask.lead}</p>
          </div>
          <ul className="ticks">{p.ask.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </div>
        <div className="ac-shots">{p.ask.figures.map((figure) => <Figure key={figure[0]} figure={figure} />)}</div>
      </section>

      <section className="section" id={a.manage} aria-labelledby={`${a.manage}-title`}>
        <SectionHead id={`${a.manage}-title`} title={p.manage.title} lead={p.manage.lead} />
        <div className="ac-manage">{p.manage.items.map(([title, text, image]) => <article key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
          <figure className="screen"><img src={image[0]} alt={image[1]} width={image[2]} height={image[3]} loading="lazy" decoding="async" /></figure>
        </article>)}</div>
      </section>

      <section className="section band page-split" id={a.light} aria-labelledby={`${a.light}-title`}>
        <div>
          <h2 id={`${a.light}-title`} className="page-h2">{p.light.title}</h2>
          <p className="page-intro">{p.light.lead}</p>
        </div>
        <div>
          <ul className="ticks">{p.light.points.map((point) => <li key={point}>{point}</li>)}</ul>
          <a className="text-link" href={p.light.link[1]} {...external}>{p.light.link[0]}</a>
        </div>
      </section>

      <Comparison id={a.compare} compare={p.compare} />

      <Questions id={a.faq} title={p.faq.title} items={p.faq.items} />
    </main>
    <Footer t={t} />
  </>;
}

// The apps you can install, one line per group: groups = [[group, names], …].
function AppGroups({ groups }) {
  return <dl className="ac-groups">{groups.map(([group, apps]) => <div key={group}><dt>{group}</dt><dd>{apps}</dd></div>)}</dl>;
}

// The comparison with the other Linux app stores, dated, with its sources folded under it. short: a few words per cell,
// so the rows are lower and the names of the stores say enough.
function Comparison({ id, compare: c, short }) {
  return <section className="section" id={id} aria-labelledby={`${id}-title`}>
    <SectionHead id={`${id}-title`} title={c.title} lead={c.lead} />
    <div className="ac-table-wrap">
      <table className={`settings-table ac-compare${short ? ' is-short' : ''}`}>
        <thead><tr>{c.head.map((cell, index) => (index === 0 ? <td key="corner" /> : <th key={cell} scope="col">{cell}</th>))}</tr></thead>
        <tbody>{c.rows.map(([label, ...cells]) => <tr key={label}>
          <th scope="row">{label}</th>
          {cells.map((cell, index) => <td key={index} data-label={c.head[index + 1]}>{cell}</td>)}
        </tr>)}</tbody>
      </table>
    </div>
    <p className="ac-note">{c.notChecked} <a href={c.report[1]} {...external}>{c.report[0]}</a></p>
    {c.weaker && <div className="page-split ac-weaker">
      <h3 className="ac-list-title">{c.weakerTitle}</h3>
      <ul className="ac-plain">{c.weaker.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>}
    <details className="ac-sources">
      <summary>{c.sourcesTitle}</summary>
      <ul>{c.sources.map(([store, version, files]) => <li key={store}>
        <strong>{store}</strong> {version}:{' '}
        {files.map(([label, href], index) => <React.Fragment key={href}>{index > 0 && ', '}<a href={href} {...external}>{label}</a></React.Fragment>)}
      </li>)}</ul>
    </details>
  </section>;
}

// A screenshot with its caption and its own pixel size: figure = [src, alt, caption, width, height].
function Figure({ figure }) {
  const [src, alt, caption, width, height] = figure;
  return <figure className="screen">
    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    <figcaption>{caption}</figcaption>
  </figure>;
}
