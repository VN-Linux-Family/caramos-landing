import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App.jsx';
import { routeOf } from './routes.js';
import './fonts.css';
import './styles.css';
import './paper.css';

// The English page used to be /?lang=en; old links and bookmarks land on /en/.
const asked = new URLSearchParams(window.location.search).get('lang');
if (window.location.pathname === '/' && asked === 'en') {
  window.location.replace(`/en/${window.location.hash}`);
} else {
  // The same table scripts/prerender.mjs renders the pages from.
  const { page, lang, slug } = routeOf(window.location.pathname);
  const root = document.getElementById('root');
  const app = <App page={page} lang={lang} slug={slug} />;
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);

  // A download click (/tai/<edition>) opens the support page, which starts the same download itself (SupportDownload in
  // App.jsx) and says so (owner 16/12). Leaving the page after the click cancelled the download while /tai was still
  // answering. The SourceForge mirror opens its own page, and the support page is Vietnamese only: both stay as they are.
  if (lang === 'vi') {
    document.addEventListener('click', (event) => {
      const link = event.target.closest?.('a[href^="/tai/"]');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const url = new URL(link.href);
      const edition = url.pathname.split('/')[2];
      if (link.target === '_blank' || url.searchParams.has('mirror') || !['cinnamon', 'xfce'].includes(edition)) return;
      event.preventDefault();
      const query = new URLSearchParams({ tai: edition, from: url.searchParams.get('from') || '' });
      window.location.assign(`/support/?${query}`);
    });
  }
}
