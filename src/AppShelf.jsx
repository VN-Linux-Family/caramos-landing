import React, { useEffect, useRef } from 'react';

// The app shelf of /app-center/: icons in groups, and what each app is when you click it (next to the icons on a wide
// screen, under the row on a phone; appcenter.css). Its HTML is made at build time (app-shelf.js) and is not in the
// browser's JavaScript: the browser takes over what the page came with. It is read here, before React starts, so the
// shelf is still there if React has to draw the page again from nothing.
const ID = 'app-shelf';
const markup = import.meta.env.SSR || import.meta.env.DEV ? (await import('./app-shelf.js')).shelfHtml : null;
const served = typeof document === 'undefined' ? null : document.getElementById(ID)?.innerHTML;
const wide = '(min-width: 961px)';

export function AppShelf({ shelf, lang }) {
  const ref = useRef(null);
  const html = useRef(null);
  if (html.current === null) html.current = { __html: served || markup?.(lang, shelf) || '' };

  useEffect(() => {
    const root = ref.current;
    const screen = window.matchMedia(wide);
    const items = [...root.querySelectorAll('.shelf-list > li')];
    const groups = [...root.querySelectorAll('[data-group]')];
    const body = root.querySelector('.shelf-body');
    const buttonOf = (item) => item.querySelector('.shelf-app');
    const show = (item) => {
      items.forEach((other) => {
        const about = other.querySelector('.shelf-about');
        about.classList.remove('is-first');
        about.hidden = other !== item;
        buttonOf(other).setAttribute('aria-expanded', String(other === item));
      });
      // Next to the icons the text does not push the page down by itself. The room it got stays, so nothing jumps back.
      if (!screen.matches) body.style.minHeight = '';
      else if (item) body.style.minHeight = `${Math.max(parseFloat(body.style.minHeight) || 0, item.querySelector('.shelf-about-inner').offsetHeight)}px`;
    };
    const isOpen = (item) => buttonOf(item).getAttribute('aria-expanded') === 'true';
    // A wide screen always has an app open next to the icons; a phone opens the page with none.
    const settle = () => {
      const visible = items.filter((item) => !item.hidden);
      if (!screen.matches) show(null);
      else if (!visible.some(isOpen)) show(visible[0]);
    };
    const onClick = (event) => {
      const group = event.target.closest('[data-group]');
      if (group) {
        groups.forEach((other) => other.setAttribute('aria-pressed', String(other === group)));
        items.forEach((item) => { item.hidden = !item.dataset.groups.split(' ').includes(group.dataset.group); });
        show(null);
        settle();
        const bar = group.parentElement;
        if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: group.offsetLeft - (bar.clientWidth - group.offsetWidth) / 2, behavior: 'smooth' });
        return;
      }
      const item = event.target.closest('.shelf-app')?.parentElement;
      if (!item) return;
      const again = isOpen(item);
      if (again && screen.matches) return;
      show(again ? null : item);
      if (!again && !screen.matches) item.querySelector('.shelf-about').scrollIntoView({ block: 'nearest' });
    };
    settle();
    root.addEventListener('click', onClick);
    screen.addEventListener('change', settle);
    return () => {
      root.removeEventListener('click', onClick);
      screen.removeEventListener('change', settle);
    };
  }, []);

  return <div id={ID} className="shelf" ref={ref} dangerouslySetInnerHTML={html.current} suppressHydrationWarning />;
}
