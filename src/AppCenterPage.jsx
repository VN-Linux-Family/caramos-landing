import React, { useState } from 'react';
import { copy } from './content.js';
import { Header, Footer, Questions, SectionHead } from './App.jsx';
import { AppShelf } from './AppShelf.jsx';
import { PartHero, PartShot } from './PartBlocks.jsx';
import './appcenter.css';

// Links to other projects' source code: plain links.
const external = { rel: 'noopener' };

// /app-center/ and /en/app-center/: the apps on a shelf, then the App Center's parts in three groups (find and install,
// look after what is installed, ask for what is missing), what keeps the computer safe, the comparison with the other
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
      <Block block={p.shelf}>
        <AppShelf shelf={p.shelf} lang={lang} />
        <p className="shelf-more">{p.shelf.more.map((part) => (typeof part === 'string' ? part : <a key={part[1]} href={part[1]}>{part[0]}</a>))}</p>
        <p className="footnote">{p.shelf.note}</p>
      </Block>
      <Block block={p.find}>
        {p.find.items.map((item, index) => <Feature key={item.id} item={item} flipped={index % 2 === 1} />)}
      </Block>
      <Block block={p.manage}>
        {p.manage.items.map((item) => <Feature key={item.id} item={item} />)}
        <Pairs items={p.manage.more} />
      </Block>
      <Block block={p.ask}>
        <ol className="ac-steps">{p.ask.steps.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ol>
        <div className="ac-shots">{p.ask.images.map((image) => <PartShot key={image[0]} image={image} />)}</div>
        <Pairs items={p.ask.more} />
      </Block>
      <section className="section band" id={p.safe.id} aria-labelledby={`${p.safe.id}-title`}>
        <div className="ac-safe">
          <SectionHead id={`${p.safe.id}-title`} title={p.safe.title} lead={p.safe.lead} />
          <PartShot image={p.safe.image} />
        </div>
        <dl className="ac-facts">{p.safe.facts.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
      </section>
      <Comparison id={a.compare} compare={p.compare} />
      <Questions id={a.faq} title={p.faq.title} items={p.faq.items} ids={p.faq.ids} />
    </main>
    <Footer t={t} />
  </>;
}

function Block({ block, children }) {
  return <section className="section" id={block.id} aria-labelledby={`${block.id}-title`}>
    <SectionHead id={`${block.id}-title`} title={block.title} lead={block.lead} />
    {children}
  </section>;
}

// One part of the App Center, with room to explain it: item = { id, title, lead, points?, table?, image }.
function Feature({ item, flipped }) {
  return <div className={`feature${flipped ? ' is-flipped' : ''}`} id={item.id}>
    <div className="feature-text">
      <h3>{item.title}</h3>
      <p className="feature-lead">{item.lead}</p>
      {item.table && <table className="ac-search">
        <thead><tr>{item.table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
        <tbody>{item.table.rows.map(([typed, found]) => <tr key={typed}><th scope="row">{typed}</th><td>{found}</td></tr>)}</tbody>
      </table>}
      {item.points && <ul className="ticks">{item.points.map((point) => <li key={point}>{point}</li>)}</ul>}
    </div>
    <PartShot image={item.image} />
  </div>;
}

// The smaller parts, two by two: the text over its picture.
function Pairs({ items }) {
  return <div className="ac-manage">{items.map((item) => <article key={item.id} id={item.id}>
    <h3>{item.title}</h3>
    <p>{item.lead}</p>
    <PartShot image={item.image} />
  </article>)}</div>;
}

// The comparison with the other Linux app stores, dated, with its sources folded under it. A few words per cell. A
// narrow screen shows the App Center next to one store, and the reader picks which (appcenter.css hides the others).
function Comparison({ id, compare: c }) {
  const [store, setStore] = useState(3);
  const on = (index) => (index === store ? 'is-on' : undefined);
  return <section className="section" id={id} aria-labelledby={`${id}-title`}>
    <SectionHead id={`${id}-title`} title={c.title} lead={c.lead} />
    <p className="ac-versus">
      <label htmlFor="ac-store">{c.versus}</label>
      <select id="ac-store" value={store} onChange={(event) => setStore(Number(event.target.value))}>
        {c.head.slice(2).map((name, index) => <option key={name} value={index + 2}>{name}</option>)}
      </select>
    </p>
    <div className="ac-table-wrap">
      <table className="settings-table ac-compare is-short">
        <thead><tr>{c.head.map((cell, index) => (index === 0 ? <td key="corner" /> : <th key={cell} scope="col" className={on(index)}>{cell}</th>))}</tr></thead>
        <tbody>{c.rows.map(([label, ...cells]) => <tr key={label}>
          <th scope="row">{label}</th>
          {cells.map((cell, index) => <td key={index} className={on(index + 1)}>{cell}</td>)}
        </tr>)}</tbody>
      </table>
    </div>
    <p className="ac-note">{c.notChecked} <a href={c.report[1]} {...external}>{c.report[0]}</a></p>
    <details className="ac-sources">
      <summary>{c.sourcesTitle}</summary>
      <ul>{c.sources.map(([name, version, files]) => <li key={name}>
        <strong>{name}</strong> {version}:{' '}
        {files.map(([label, href], index) => <React.Fragment key={href}>{index > 0 && ', '}<a href={href} {...external}>{label}</a></React.Fragment>)}
      </li>)}</ul>
    </details>
  </section>;
}
