import React, { useRef, useState } from 'react';

// One large picture of a look, the looks to pick from, and Light / Dark. The home page and /caramos-looks/ show it.
// items: copy[lang].lookGallery ([id, name, text, dark picture, light picture]); words: { label, light, dark }.
export function LookGallery({ items, words }) {
  const [at, setAt] = useState(0);
  const [dark, setDark] = useState(true);
  const tabs = useRef([]);
  const key = (event) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (at + step + items.length) % items.length;
    setAt(next);
    tabs.current[next]?.focus();
  };
  const [id, name, text, darkShot, lightShot] = items[at];
  const [src, alt, width, height, small] = dark ? darkShot : lightShot;
  return <div className="look-gallery">
    <div className="look-gallery-bar">
      <div className="look-names" role="tablist" aria-label={words.label} onKeyDown={key}>
        {items.map(([key_, label], index) => <button key={key_} type="button" role="tab" id={`look-${key_}`} aria-controls="look-panel"
          aria-selected={index === at} tabIndex={index === at ? 0 : -1} ref={(node) => { tabs.current[index] = node; }} onClick={() => setAt(index)}>{label}</button>)}
      </div>
      <div className="look-mode">
        <button type="button" aria-pressed={!dark} onClick={() => setDark(false)}>{words.light}</button>
        <button type="button" aria-pressed={dark} onClick={() => setDark(true)}>{words.dark}</button>
      </div>
    </div>
    <div id="look-panel" role="tabpanel" aria-labelledby={`look-${id}`}>
      <img src={src} srcSet={`${small} 800w, ${src} 1600w`} sizes="(max-width: 960px) 100vw, 1200px" alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      <p><b>{name}.</b> {text}</p>
    </div>
  </div>;
}
