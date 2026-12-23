import React, { Fragment } from 'react';
import { copy, sizeOf, srcSetOf } from './content.js';
import { pathOf } from './routes.js';
import { Header, Footer, Facts, Questions, SectionHead, Shot, PagePain } from './App.jsx';
import { PartHero, PartSection } from './PartBlocks.jsx';
import './typing.css';

// Links to other projects (Lotus, Unikey, Bamboo): plain links to their own pages.
const external = { rel: 'noopener' };

// /go-tieng-viet/ and /en/vietnamese-typing/: typing Vietnamese on Linux, how it works on CaramOS (Fcitx5 + Lotus,
// Telex), switching to VNI or VIQR, what Lotus does, the input methods for Ubuntu and Linux Mint, old TCVN3/VNI
// documents and what does not work yet. Words are in typing-content.js; the home page's typing section links here.
//
// The Vietnamese page is shorter (TypingShort): V and A, the typing styles, old documents, Lotus, the input methods for
// Ubuntu and Linux Mint, the questions.
export function TypingPage({ lang }) {
  return copy[lang].typing.sections ? <TypingShort lang={lang} /> : <TypingLong lang={lang} />;
}

function TypingShort({ lang }) {
  const t = copy[lang];
  const g = t.typing;
  const a = g.anchors;
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page="typing" lang={lang} />
    <main id="main" className="page-main part-page typing">
      <PartHero h={g.hero} lang={lang} />
      {g.sections.map((block, index) => <PartSection key={block.id} block={block} flipped={index % 2 === 1}>
        {block.table && <table className="settings-table typing-keys">
          <thead><tr>{block.table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
          <tbody>{block.table.rows.map(([style, ...cells]) => <tr key={style}>
            <th scope="row" translate="no">{style}</th>
            {cells.map((cell, n) => <td key={n} data-label={block.table.head[n + 1]}><Code text={cell} /></td>)}
          </tr>)}</tbody>
        </table>}
      </PartSection>)}

      <LotusSection id={a.lotus} lotus={g.lotus} />

      <section className="section" id={a.others} aria-labelledby={`${a.others}-title`}>
        <SectionHead id={`${a.others}-title`} title={g.others.title} lead={g.others.lead} />
        <OthersTable others={g.others} />
        <div className="page-split typing-ubuntu">
          <h3 className="typing-steps-title">{g.others.stepsTitle}</h3>
          <div>
            <Steps items={g.others.steps} />
            <p className="typing-note">{g.others.note}</p>
          </div>
        </div>
      </section>

      <Questions id={a.faq} title={g.faq.title} items={g.faq.items} ids={g.faq.ids} />
    </main>
    <Footer t={t} />
  </>;
}

// What Lotus does, in short items.
function LotusSection({ id, lotus }) {
  return <section className="section" id={id} aria-labelledby={`${id}-title`}>
    <SectionHead id={`${id}-title`} title={lotus.title} lead={lotus.lead} />
    <div className="extras-list is-three">{lotus.items.map(([title, text]) => <div key={title}><h3>{title}</h3><p><Code text={text} /></p></div>)}</div>
    <a className="text-link" href={lotus.link[1]} {...external}>{lotus.link[0]}</a>
  </section>;
}

// The input methods of other distributions: rows = [name, framework, source, note, link]. The note's column is there only
// when the head names it.
function OthersTable({ others }) {
  return <table className="settings-table typing-others">
    <thead><tr>{others.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
    <tbody>{others.rows.map(([name, base, source, note, href]) => <tr key={name}>
      <th scope="row" translate="no">{href ? <a href={href} {...external}>{name}</a> : name}</th>
      {[base, source, note].slice(0, others.head.length - 1).map((cell, n) => <td key={n} data-label={others.head[n + 1]}>{cell}</td>)}
    </tr>)}</tbody>
  </table>;
}

function TypingLong({ lang }) {
  const t = copy[lang];
  const g = t.typing;
  const a = g.anchors;
  const download = `${pathOf('home', lang)}#download`;
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page="typing" lang={lang} />
    <main id="main" className="page-main typing">
      <section className="page-hero" aria-labelledby="page-title">
        <div className="page-hero-copy">
          <PagePain text={g.hero.pain} lang={lang} />
          <h1 id="page-title" className="page-title">{g.hero.title}</h1>
          <p className="page-lead">{g.hero.lead}</p>
          <div className="hero-actions is-single">
            <a className="btn btn-amber btn-large" href={download}><span>{g.hero.cta}</span></a>
            <a className="text-link" href={`#${a.change}`}>{g.hero.link}</a>
          </div>
        </div>
        <figure className="page-hero-media hero-figure">
          <Shot image={g.hero.image} eager />
          <figcaption>{g.hero.caption}</figcaption>
        </figure>
        <Facts items={g.hero.facts} />
      </section>

      <section className="section page-split" id={a.caramos} aria-labelledby={`${a.caramos}-title`}>
        <div>
          <h2 id={`${a.caramos}-title`} className="page-h2">{g.caramos.title}</h2>
          <p className="page-intro">{g.caramos.lead}</p>
        </div>
        <div>
          <Steps items={g.caramos.steps} />
          <h3 className="list-title">{g.caramos.alsoTitle}</h3>
          <ul className="ticks">{g.caramos.also.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="section" id={a.change} aria-labelledby={`${a.change}-title`}>
        <div className="page-split">
          <div>
            <h2 id={`${a.change}-title`} className="page-h2">{g.change.title}</h2>
            <p className="page-intro">{g.change.lead}</p>
          </div>
          <Steps items={g.change.steps} />
        </div>
        <h3 className="typing-table-title">{g.change.tableTitle}</h3>
        <table className="settings-table typing-styles">
          <thead><tr>{g.change.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
          <tbody>{g.change.rows.map(([style, text]) => <tr key={style}>
            <th scope="row" translate="no">{style}</th>
            <td><Code text={text} /></td>
          </tr>)}</tbody>
        </table>
        <p className="typing-note">{g.change.charset}</p>
      </section>

      <LotusSection id={a.lotus} lotus={g.lotus} />

      <section className="section" id={a.others} aria-labelledby={`${a.others}-title`}>
        <SectionHead id={`${a.others}-title`} title={g.others.title} lead={g.others.lead} />
        <OthersTable others={g.others} />
        <div className="page-split typing-ubuntu">
          <h3 className="typing-steps-title">{g.others.stepsTitle}</h3>
          <div>
            <Steps items={g.others.steps} />
            <p className="typing-note">{g.others.note}</p>
          </div>
        </div>
        <p className="typing-cta">{g.others.caramos} <a href={download}>{g.others.cta}</a></p>
      </section>

      <section className="section" id={a.old} aria-labelledby={`${a.old}-title`}>
        <div className="feature page-feature">
          <div className="feature-text">
            <h2 id={`${a.old}-title`} className="page-h2">{g.old.title}</h2>
            <p className="feature-lead">{g.old.lead}</p>
            <ul className="ticks">{g.old.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
          <div className="feature-media">
            <img className="media-main" src={g.old.image[0]} srcSet={srcSetOf(g.old.image[0])} sizes="(max-width: 960px) 100vw, 58vw" alt={g.old.image[1]} {...sizeOf(g.old.image[0])} loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      <section className="section page-split" id={a.limits} aria-labelledby={`${a.limits}-title`}>
        <div>
          <h2 id={`${a.limits}-title`} className="page-h2">{g.limits.title}</h2>
          <p className="page-intro">{g.limits.lead}</p>
        </div>
        <div>
          <ul className="typing-limits">{g.limits.items.map((item) => <li key={item}>{item}</li>)}</ul>
          <a className="text-link" href={g.limits.report[1]}>{g.limits.report[0]}</a>
        </div>
      </section>

      <Questions id={a.faq} title={g.faq.title} items={g.faq.items} />
    </main>
    <Footer t={t} />
  </>;
}

// Steps in order, each with a short title and its text: items = [[title, text], …].
function Steps({ items }) {
  return <ol className="steps typing-steps">{items.map(([title, text]) => <li key={title}><strong>{title}</strong><span><Code text={text} /></span></li>)}</ol>;
}

// Keys and commands are written {{like this}} in typing-content.js (a backtick is itself a VIQR key). Each word of a
// command keeps its letters together, so a long command breaks only between words on a phone.
function Code({ text }) {
  const parts = text.split(/\{\{|\}\}/);
  if (parts.length < 3) return text;
  return parts.map((part, index) => (index % 2
    ? <code key={index} translate="no">{part.split(' ').map((word, n) => <Fragment key={n}>{n > 0 && ' '}<span>{word}</span></Fragment>)}</code>
    : <Fragment key={index}>{part}</Fragment>));
}
