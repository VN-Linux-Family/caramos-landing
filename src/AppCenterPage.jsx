import React from 'react';
import { copy } from './content.js';
import { Header, Footer, Questions, SectionHead } from './App.jsx';
import { PartHero, PartSection } from './PartBlocks.jsx';
import './appcenter.css';

// Links to other projects' source code: plain links.
const external = { rel: 'noopener' };

// /app-center/ and /en/app-center/: one block per section of the App Center, the apps, the comparison with the other
// Linux app stores (dated, with its sources) and the questions. Words are in appcenter-content.js; the home page's App
// Center step, the menu and the footer link here.
export function AppCenterPage({ lang }) {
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
      <Comparison id={a.compare} compare={p.compare} />
      <Questions id={a.faq} title={p.faq.title} items={p.faq.items} ids={p.faq.ids} />
    </main>
    <Footer t={t} />
  </>;
}


// The apps you can install, one line per group: groups = [[group, names], …].
function AppGroups({ groups }) {
  return <dl className="ac-groups">{groups.map(([group, apps]) => <div key={group}><dt>{group}</dt><dd>{apps}</dd></div>)}</dl>;
}

// The comparison with the other Linux app stores, dated, with its sources folded under it. A few words
// per cell, so the rows are low and the names of the stores say enough.
function Comparison({ id, compare: c }) {
  return <section className="section" id={id} aria-labelledby={`${id}-title`}>
    <SectionHead id={`${id}-title`} title={c.title} lead={c.lead} />
    <div className="ac-table-wrap">
      <table className="settings-table ac-compare is-short">
        <thead><tr>{c.head.map((cell, index) => (index === 0 ? <td key="corner" /> : <th key={cell} scope="col">{cell}</th>))}</tr></thead>
        <tbody>{c.rows.map(([label, ...cells]) => <tr key={label}>
          <th scope="row">{label}</th>
          {cells.map((cell, index) => <td key={index} data-label={c.head[index + 1]}>{cell}</td>)}
        </tr>)}</tbody>
      </table>
    </div>
    <p className="ac-note">{c.notChecked} <a href={c.report[1]} {...external}>{c.report[0]}</a></p>
    <details className="ac-sources">
      <summary>{c.sourcesTitle}</summary>
      <ul>{c.sources.map(([store, version, files]) => <li key={store}>
        <strong>{store}</strong> {version}:{' '}
        {files.map(([label, href], index) => <React.Fragment key={href}>{index > 0 && ', '}<a href={href} {...external}>{label}</a></React.Fragment>)}
      </li>)}</ul>
    </details>
  </section>;
}
