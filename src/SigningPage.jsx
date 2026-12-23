import React from 'react';
import { copy } from './content.js';
import { Header, Footer, Facts, Questions, SectionHead, Shot, MapSection, PagePain } from './App.jsx';
import { PartHero, PartShot } from './PartBlocks.jsx';
import { diagrams } from './diagrams.js';
import './signing.css';

// Links to the makers of the two apps by others: a plain link, not a recommendation for search engines.
const external = { rel: 'nofollow noopener' };

// /chu-ky-so/ and /en/digital-signatures/: what signing with a digital signature does on CaramOS today, and the
// three apps of the App Center's "Chữ ký số" step. A map (diagrams.js, `signing`) comes right under the hero, then
// what works today. The App
// Center's links and "Tìm hiểu thêm" buttons open the app blocks (#ky-so-caramos, #vgca-xeonline, #ky-so-da-nang, the
// same in both languages). Words are in signing-content.js; an app block may carry screenshots (`figures`).
//
// The Vietnamese page is shorter (SigningShort): the map, the three apps with what to know before installing them, how
// to try your own token, the questions.
export function SigningPage({ lang }) {
  return copy[lang].signing.apps.short ? <SigningShort lang={lang} /> : <SigningLong lang={lang} />;
}

function SigningShort({ lang }) {
  const t = copy[lang];
  const s = t.signing;
  const a = s.anchors;
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page="signing" lang={lang} />
    <main id="main" className="page-main part-page signing">
      <PartHero h={s.hero} lang={lang} />
      <MapSection id={a.map} text={s.map} diagram={diagrams.signing} lang={lang} words={t.diagramWords} />

      <section className="section" id={a.apps} aria-labelledby={`${a.apps}-title`}>
        <SectionHead id={`${a.apps}-title`} title={s.apps.title} lead={s.apps.lead} />
        {s.apps.short.map((app) => <article key={app.id} id={app.id} className="signing-app is-short" aria-labelledby={`${app.id}-title`}>
          <div className={app.image ? 'feature page-feature' : 'page-split'}>
            <div className="feature-text">
              <h3 id={`${app.id}-title`}>{app.name}</h3>
              <p className="signing-maker">{app.maker}</p>
              <p className="feature-lead">{app.lead}</p>
              <a className="text-link" href={app.link[1]} {...external}>{app.link[0]}</a>
            </div>
            {app.image ? <PartShot image={app.image} /> : <Know title={s.apps.knowTitle} items={app.know} />}
          </div>
          {app.image && <Know title={s.apps.knowTitle} items={app.know} wide />}
        </article>)}
        <aside className="signing-disclaimer is-wide" aria-labelledby="disclaimer-title">
          <h3 id="disclaimer-title">{s.apps.disclaimerTitle}</h3>
          <Disclaimer apps={s.apps} />
        </aside>
      </section>

      <section className="section page-split" id={a.help} aria-labelledby={`${a.help}-title`}>
        <div>
          <h2 id={`${a.help}-title`} className="page-h2">{s.help.title}</h2>
          <p className="page-intro">{s.help.lead}</p>
        </div>
        <div className="signing-help">
          <ol className="steps">{s.help.steps.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ol>
          <a className="btn btn-amber btn-large" href={s.help.mail}><span>{s.help.button}</span></a>
          <ul className="signing-know">{s.help.notes.map((note) => <li key={note}>{note}</li>)}</ul>
        </div>
      </section>

      <Questions id={a.faq} title={s.faq.title} items={s.faq.items} ids={s.faq.ids} />
    </main>
    <Footer t={t} />
  </>;
}

// What to know before installing an app; wide: two columns under the app's picture.
function Know({ title, items, wide }) {
  return <div className={`signing-know-block${wide ? ' is-wide' : ''}`}>
    <h4 className="list-title">{title}</h4>
    <ul className="signing-know">{items.map((item) => <li key={item}>{item}</li>)}</ul>
  </div>;
}

function Disclaimer({ apps }) {
  const [before, text, href] = apps.disclaimerContact;
  return <>
    {apps.disclaimer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    <p>{before} <a href={href}>{text}</a>.</p>
  </>;
}

function SigningLong({ lang }) {
  const t = copy[lang];
  const s = t.signing;
  const a = s.anchors;
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page="signing" lang={lang} />
    <main id="main" className="page-main signing">
      <section className="page-hero is-business" aria-labelledby="page-title">
        <div className="page-hero-copy">
          <PagePain text={s.hero.pain} lang={lang} />
          <h1 id="page-title" className="page-title">{s.hero.title}</h1>
          <p className="page-lead">{s.hero.lead}</p>
          <p className="status-note"><strong>{s.hero.status[0]}</strong> {s.hero.status[1]}</p>
          <div className="hero-actions is-single">
            <a className="btn btn-amber btn-large" href={`#${a.apps}`}><span>{s.hero.cta}</span></a>
            <a className="text-link" href={`#${a.help}`}>{s.hero.helpLink}</a>
          </div>
        </div>
        <figure className="page-hero-media hero-figure">
          <Shot image={s.hero.image} eager />
          <figcaption>{s.hero.caption}</figcaption>
        </figure>
        <Facts items={s.hero.facts} />
      </section>

      <MapSection id={a.map} text={s.map} diagram={diagrams.signing} lang={lang} words={t.diagramWords} />

      <section className="section" id={a.today} aria-labelledby={`${a.today}-title`}>
        <SectionHead id={`${a.today}-title`} title={s.today.title} />
        <p className="signing-answer">{s.today.answer}</p>
        <p className="signing-note">{s.today.note}</p>
        <table className="settings-table signing-today">
          <thead><tr>{s.today.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
          <tbody>{s.today.rows.map(([task, text, checked]) => <tr key={task}>
            <th scope="row">{task}</th>
            <td>{text}<span className="signing-check"><strong>{s.today.checkLabel}</strong> {checked}</span></td>
          </tr>)}</tbody>
        </table>
      </section>

      <section className="section page-split" id={a.what} aria-labelledby={`${a.what}-title`}>
        <div>
          <h2 id={`${a.what}-title`} className="page-h2">{s.what.title}</h2>
          <p className="page-intro">{s.what.lead}</p>
        </div>
        <div>
          <h3 className="list-title signing-first-title">{s.what.systemsTitle}</h3>
          <dl className="security-list signing-systems">{s.what.systems.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
        </div>
      </section>

      <section className="section" aria-labelledby="keys-title">
        <SectionHead id="keys-title" title={s.keys.title} />
        <div className="extras-list is-three">{s.keys.items.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
      </section>

      <section className="section" id={a.apps} aria-labelledby={`${a.apps}-title`}>
        <div className="page-split signing-apps-head">
          <div>
            <h2 id={`${a.apps}-title`} className="page-h2">{s.apps.title}</h2>
            <p className="page-intro">{s.apps.lead}</p>
            <aside className="signing-disclaimer" aria-labelledby="disclaimer-title">
              <h3 id="disclaimer-title">{s.apps.disclaimerTitle}</h3>
              <Disclaimer apps={s.apps} />
            </aside>
          </div>
          <Figure figure={s.apps.dialog} />
        </div>
        {s.apps.items.map((app) => <article key={app.id} id={app.id} className="signing-app" aria-labelledby={`${app.id}-title`}>
          <header className="signing-app-head">
            <h3 id={`${app.id}-title`}>{app.name}</h3>
            <p>{app.maker}</p>
          </header>
          <dl className="security-list signing-facts">{app.facts.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
          {app.figures && <div className="signing-app-shots">{app.figures.map((figure) => <Figure key={figure[0]} figure={figure} />)}</div>}
          <div className="signing-app-lists">
            <div>
              <h4 className="list-title">{app.canTitle}</h4>
              <ul className="ticks">{app.can.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div>
              <h4 className="list-title">{app.knowTitle}</h4>
              {app.knowNote && <p className="signing-note">{app.knowNote}</p>}
              <ul className="signing-know">{app.know.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
          {app.link && <a className="text-link" href={app.link[1]} {...external}>{app.link[0]}</a>}
        </article>)}
      </section>

      <section className="section page-split" id={a.help} aria-labelledby={`${a.help}-title`}>
        <div>
          <h2 id={`${a.help}-title`} className="page-h2">{s.help.title}</h2>
          <p className="page-intro">{s.help.lead}</p>
          <ol className="steps">{s.help.steps.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ol>
        </div>
        <div className="signing-help">
          <a className="btn btn-amber btn-large" href={s.help.mail}><span>{s.help.button}</span></a>
          <a className="text-link" href={s.help.download[1]}>{s.help.download[0]}</a>
          <ul className="signing-know">{s.help.notes.map((note) => <li key={note}>{note}</li>)}</ul>
        </div>
      </section>

      <Questions id={a.faq} title={s.faq.title} items={s.faq.items} />
    </main>
    <Footer t={t} />
  </>;
}

// A screenshot with its caption and its own pixel size: figure = [src, alt, caption, width, height].
function Figure({ figure }) {
  const [src, alt, caption, width, height] = figure;
  return <figure className="screen">
    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    <figcaption>{caption}</figcaption>
  </figure>;
}
