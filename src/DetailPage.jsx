import React from 'react';
import { VERSION, copy } from './content.js';
import { pathOf } from './routes.js';
import {
  Header, Footer, Feature, Printers, Upgrade, ReleaseNotes, Questions, Community, Extras, Compare, DailyWallpaper,
  Gallery, WhatsNewMore, useCopyCommand, useGithubProject,
} from './App.jsx';
import { Accent, FlowBoard, FanBoard, DriverBoard, ConvertBoard, VersionStrip } from './Khe.jsx';
import { kheCopy } from './khe-content.js';
import './showcase.css';

// The pages the home page's details moved to (owner, 2/12/2026). Each keeps the blocks, screenshots and words the
// home page used to carry, word for word from content.js; only the page around them is new: a breadcrumb back home,
// an H1 with its green words and a lead (pages-content.js), then the blocks. scripts/prerender.mjs gives each one
// its own title, description, canonical, hreflang and JSON-LD (WebPage, BreadcrumbList, FAQPage on the FAQ page).
export const DETAIL_PAGES = ['updatesPage', 'windowsPage', 'hardwarePage', 'featuresPage', 'faqPage', 'communityPage'];

// The updates page copies commands; the community page loads the GitHub numbers. Only they run those hooks.
function UpdatesBody({ t, lang, feature, k }) {
  const [copied, copyCommand] = useCopyCommand();
  return <>
    <Feature feature={feature('auto-update')} lang={lang}
      board={<><FlowBoard data={k.flows.update} latest={t.releaseNotes[0][0]} /><VersionStrip lang={lang} base={VERSION} notes={t.releaseNotes} /></>} />
    <Upgrade t={t} lang={lang} copied={copied} onCopy={copyCommand} />
    <ReleaseNotes t={t} lang={lang} />
  </>;
}
function CommunityBody({ t, lang }) {
  const github = useGithubProject();
  return <Community t={t} lang={lang} {...github} bare />;
}

function Body({ page, lang }) {
  const t = copy[lang];
  const k = kheCopy[lang];
  const feature = (id) => [...t.features, ...t.whatsNew.blocks].find((item) => item.id === id);
  switch (page) {
    case 'updatesPage':
      return <UpdatesBody t={t} lang={lang} feature={feature} k={k} />;
    case 'windowsPage':
      return <>
        <Feature feature={feature('windows-transfer')} lang={lang} board={<FanBoard data={k.fans.move} />} />
        <Feature feature={feature('windows-documents')} flip lang={lang} board={<ConvertBoard lang={lang} />} />
      </>;
    case 'hardwarePage':
      return <>
        <Feature feature={feature('driver-check')} lang={lang} board={<DriverBoard lang={lang} />} />
        <Printers t={t} lang={lang} />
      </>;
    case 'featuresPage':
      return <>
        <Feature feature={feature('app-center')} lang={lang} board={<FlowBoard data={k.flows.appCenter} />} />
        <Feature feature={feature('control-center')} flip lang={lang} />
        <Feature feature={feature('help')} lang={lang} board={<FlowBoard data={k.flows.help} />} />
        <Feature feature={feature('island-dock')} lang={lang} />
        <Feature feature={feature('lunar')} flip lang={lang} />
        <Feature feature={feature('look')} lang={lang} />
        <Gallery t={t} />
        <DailyWallpaper t={t} lang={lang} />
        <WhatsNewMore t={t} lang={lang} />
        <Extras t={t} lang={lang} />
        <Compare t={t} lang={lang} />
      </>;
    case 'faqPage':
      return <Questions id="faq" items={t.faq.items} bare />;
    case 'communityPage':
      return <CommunityBody t={t} lang={lang} />;
    default:
      return null;
  }
}

export function DetailPage({ page, lang }) {
  const t = copy[lang];
  const p = t[page];
  // The H1 and the lead: the page's own, or, where the home page had a section heading for these blocks, that one.
  const heading = {
    featuresPage: [t.featuresTitle, t.featuresLead],
    faqPage: [t.faq.title, p.hero && p.hero.lead],
    communityPage: [t.communityTitle, t.communityLead],
  }[page] || [p.hero.title, p.hero.lead];
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page={page} lang={lang} />
    <main id="main" className={`home-main detail detail-${page}`}>
      <header className="detail-hero">
        <span className="detail-orb" aria-hidden="true" />
        <nav className="crumbs" aria-label={lang === 'vi' ? 'Bạn đang ở' : 'Breadcrumb'}>
          <a href={pathOf('home', lang)}>CaramOS</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{p.navName}</span>
        </nav>
        <h1 className="detail-title"><Accent text={heading[0]} lang={lang} /></h1>
        {heading[1] && <p className="detail-lead">{heading[1]}</p>}
      </header>
      <Body page={page} lang={lang} />
    </main>
    <Footer t={t} />
  </>;
}
