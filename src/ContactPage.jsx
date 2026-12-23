import React from 'react';
import { copy } from './content.js';
import { Header, Footer, SectionHead, SvgIcon, GithubMark } from './App.jsx';
import { PartFeature } from './PartBlocks.jsx';
import './contact.css';

// /lien-he/ and /en/contact/: every way to reach CaramOS and Vietnam Linux Family, in the home page's channel list
// style, Feedback & Help on the computer itself (with its picture on the Vietnamese page), and where the makers of
// software named on the site ask for a correction. Words are in contact-content.js.
export function ContactPage({ lang }) {
  const t = copy[lang];
  const c = t.contact;
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page="contact" lang={lang} />
    <main id="main" className={`page-main${c.onComputer.image ? ' part-page' : ''}`}>
      <section className="page-hero is-text" aria-labelledby="page-title">
        <div className="page-hero-copy">
          <h1 id="page-title" className="page-title">{c.hero.title}</h1>
          <p className="page-lead">{c.hero.lead}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="channels-title">
        <SectionHead id="channels-title" title={c.channelsTitle} />
        <ul className="channel-list">
          {c.channels.map(([icon, name, shown, text, href]) => <li key={href}>
            <a href={href}>
              <span className="channel-icon">{icon === 'github' ? <GithubMark /> : <SvgIcon name={icon} />}</span>
              <span className="channel-name">{name}</span>
              <span className="channel-meta">{shown}</span>
              <span className="channel-desc">{text}</span>
            </a>
          </li>)}
        </ul>
      </section>

      {c.onComputer.image ? <>
        <section className="section" aria-labelledby="tren-may-title">
          <PartFeature block={{ id: 'tren-may', title: c.onComputer.title, lead: c.onComputer.text, image: c.onComputer.image, link: c.onComputer.link }} />
        </section>
        <section className="section"><Makers makers={c.makers} /></section>
      </> : <section className="section page-split is-even">
        <div>
          <h2 className="page-h2 contact-h2">{c.onComputer.title}</h2>
          <p className="page-intro">{c.onComputer.text}</p>
        </div>
        <Makers makers={c.makers} />
      </section>}
    </main>
    <Footer t={t} />
  </>;
}

function Makers({ makers }) {
  return <div id={makers.id}>
    <h2 className="page-h2 contact-h2">{makers.title}</h2>
    <p className="page-intro">{makers.text}</p>
    <a className="btn btn-amber btn-large contact-mail" href={makers.mail}><span>{makers.button}</span></a>
  </div>;
}
