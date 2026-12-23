import React from 'react';
import { copy, canonUsbPrinters, captdriverPrinters, networkPrinters } from './content.js';
import { Header, Footer, Questions, SectionHead, MapSection, ModelList } from './App.jsx';
import { PartHero, PartSection } from './PartBlocks.jsx';
import { diagrams } from './diagrams.js';
import './printers.css';

// /may-in/ and /en/printers/: printers on CaramOS. The map (diagrams.js, `printers`) comes right under the hero, then
// Canon CAPT printers over USB and on the network (Driver Check), the other printers and their drivers, Print Queue
// and the questions. Words are in printers-content.js; the model lists are the home page's
// (content.js). The home page's printer section, its printer question and the footer link here.
export function PrintersPage({ lang }) {
  const t = copy[lang];
  const p = t.printing;
  const a = p.anchors;
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page="printing" lang={lang} />
    <main id="main" className="page-main part-page printing">
      <PartHero h={p.hero} lang={lang} />
      <MapSection id={a.map} text={p.map} diagram={diagrams.printers} lang={lang} words={t.diagramWords} />

      <section className="section" id={a.usb} aria-labelledby={`${a.usb}-title`}>
        <SectionHead id={`${a.usb}-title`} title={p.usb.title} lead={p.usb.lead} />
        <div className="printer-lists printing-lists">
          <Models group={p.usb.groups[0]} models={canonUsbPrinters} unit={p.usb.models} />
          <Models group={p.usb.groups[1]} models={captdriverPrinters} unit={p.usb.models} note={p.usb.experimental} />
        </div>
        <p className="footnote">{p.usb.unsupported}</p>
      </section>

      <PartSection block={p.lan}>
        <Models group={[p.lan.listTitle]} models={networkPrinters} unit={p.usb.models} />
      </PartSection>

      <section className="section" id={a.others} aria-labelledby={`${a.others}-title`}>
        <SectionHead id={`${a.others}-title`} title={p.others.title} lead={p.others.lead} />
        <div className="extras-list is-three">{p.others.drivers.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
        <p className="footnote">{p.others.more}</p>
      </section>

      <PartSection block={p.queue} flipped />

      <Questions id={a.faq} title={p.faq.title} items={p.faq.items} ids={p.faq.ids} />
    </main>
    <Footer t={t} />
  </>;
}

// A list of printer models under the driver they use: group = [title, one line or nothing].
function Models({ group: [title, text], models, unit, note }) {
  return <div className="printing-models">
    <h3>{title} <span className="count">{models.length} {unit}</span></h3>
    {text && <p>{text}</p>}
    <ModelList models={models} note={note} />
  </div>;
}
