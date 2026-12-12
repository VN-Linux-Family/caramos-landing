// The drawn screens of the six steps (M4–M9), the two panels of M11 and the screen of M12: flat HTML in ink, paper
// and grey, with real text, never screenshots (landing audit P1-05). Each step's screen has one element with
// data-anchor (where the orange dot stops) and the status label the dot brings; what changes when the dot arrives is
// driven by .is-on on the step's section, in CSS, never on a timer of its own. Device shells come later from agy;
// until then each screen sits in a plain ink frame.
import React from 'react';

function Scene({ kind, alt, children, status, n }) {
  return <figure className={`tm-scene is-${kind}`} id={`hinh-0${n}`}>
    <div className="tm-scene-in">{children}</div>
    {status && <span className="tm-status" aria-hidden="true">{status}</span>}
    <figcaption className="visually-hidden">{alt}</figcaption>
  </figure>;
}

function Taskbar({ right }) {
  return <div className="tm-taskbar" aria-hidden="true">
    <span className="tm-island is-start"><i /></span>
    <span className="tm-island is-mid"><i /><i /><i /><i /></span>
    <span className="tm-island is-end">{right}</span>
  </div>;
}

const tick = <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>;

export function UsbScene({ w, status }) {
  const s = w.usb;
  return <Scene kind="usb" n={1} alt={s.alt} status={status}>
    <div className="tm-screen">
      <span className="tm-desk-icon" data-anchor id="neo-01">
        <svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="4" width="22" height="17" rx="3" /><path d="M11 27h10M16 21v6M11 13l4 4 7-8" /></svg>
        <span>{s.icon}</span>
      </span>
      <div className="tm-win is-driver">
        <p className="tm-win-title">{s.window}</p>
        <ul className="tm-rows">{s.rows.map(([name, state]) => <li key={name}><span>{name}</span><span className={state === s.rows[2][1] ? 'is-soft' : 'is-ok'}>{state}</span></li>)}</ul>
        <span className="tm-ui-btn is-ghost">{s.save}</span>
      </div>
      <Taskbar right={<b>V</b>} />
    </div>
  </Scene>;
}

export function TypingScene({ w, status }) {
  const s = w.typing;
  let k = 0;
  return <Scene kind="typing" n={2} alt={s.alt} status={status}>
    <div className="tm-lotus">
      <div className="tm-lotus-head"><b>{s.card}</b><span>{s.mode}</span><span className="tm-tray"><b className="tm-tray-v">V</b><span>10:24</span></span></div>
      <p className="tm-label">{s.keysLabel}</p>
      <p className="tm-keys">
        <span className="visually-hidden">{s.keys}</span>
        {[...s.keys].map((c, i) => (c === ' '
          ? <span key={i} className="tm-key is-space" aria-hidden="true" />
          : <span key={i} className="tm-key" aria-hidden="true" style={{ '--i': k++ }}>{c}</span>))}
      </p>
      <div className="tm-out" data-anchor id="neo-02"><span className="tm-label">{s.outLabel}</span><strong>{s.out}</strong></div>
      <p className="tm-why"><span className="tm-label">{s.why}</span>{s.rules}</p>
      <p className="tm-switch"><kbd>{s.switchKeys}</kbd><span>{s.switchText}</span></p>
      <p className="tm-lotus-foot">{s.foot}</p>
    </div>
  </Scene>;
}

export function PrinterScene({ w, status }) {
  const s = w.printer;
  return <Scene kind="printer" n={3} alt={s.alt} status={status}>
    <div className="tm-screen">
      <p className="tm-notice">{s.notice}</p>
      <div className="tm-win is-driver">
        <p className="tm-win-title">{s.window}</p>
        <ul className="tm-rows">
          {s.rows.map(([name, state]) => <li key={name}><span>{name}</span><span className={state === s.rows[2][1] ? 'is-soft' : 'is-ok'}>{state}</span></li>)}
          <li className="tm-printer-row" data-anchor id="neo-03">
            <span><b>{s.printer}</b><span className="tm-flip"><span className="a">{s.missing}</span><span className="b">{s.ok}</span></span></span>
            <span className="tm-ui-btn tm-steps3"><span className="a">{s.button[0]}</span><span className="b">{s.button[1]}</span><span className="c">{s.button[2]}</span></span>
          </li>
        </ul>
      </div>
      <svg className="tm-printer" viewBox="0 0 120 84" aria-hidden="true"><path d="M26 30V8h68v22M14 30h92a6 6 0 0 1 6 6v26H8V36a6 6 0 0 1 6-6zM28 56h64v22H28z" /><path d="M96 42h6" /></svg>
    </div>
  </Scene>;
}

export function AppsScene({ w, status }) {
  const s = w.apps;
  return <Scene kind="apps" n={4} alt={s.alt} status={status}>
    <div className="tm-appc">
      <ul className="tm-appc-side">{s.side.map((name, i) => <li key={name} className={[i === 0 && 'is-on', i === s.sideBreak && 'is-break'].filter(Boolean).join(' ') || undefined}>{name}</li>)}</ul>
      <div className="tm-appc-main">
        {s.groups.map(([group, apps]) => <div key={group} className={`tm-appc-group${apps.length ? ' is-open' : ''}`}>
          <p className="tm-appc-head"><span>{group}</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d={apps.length ? 'M3 4.5 6 7.5 9 4.5' : 'M4.5 3 7.5 6 4.5 9'} /></svg></p>
          {apps.map((app) => {
            const picked = app === 'ONLYOFFICE' || app === 'Zalo';
            return <p key={app} className={`tm-appc-row${picked ? ' is-pick' : ''}`}>
              <span className="tm-appc-ico" aria-hidden="true">{app[0]}</span><span>{app}</span>
              <span className="tm-check" data-anchor={app === 'Zalo' ? '' : undefined} id={app === 'Zalo' ? 'neo-04' : undefined}>{tick}</span>
            </p>;
          })}
        </div>)}
        <p className="tm-appc-foot"><span className="tm-ui-btn is-ink tm-steps3"><span className="a">{s.button[0]}</span><span className="b">{s.button[1]}</span><span className="c">{s.button[2]}</span></span></p>
      </div>
    </div>
  </Scene>;
}

export function UpdateScene({ w, status }) {
  const s = w.update;
  return <Scene kind="update" n={5} alt={s.alt} status={status}>
    <div className="tm-screen">
      <div className="tm-win is-doc" aria-hidden="true"><p className="tm-win-title">ONLYOFFICE</p><i /><i /><i /><i /><i /></div>
      <p className="tm-notice">{s.notice}</p>
      <div className="tm-win is-ota">
        <p className="tm-win-title">{s.window}</p>
        <div className="tm-switch-row"><span><b>{s.switchLabel}</b><small>{s.switchNote}</small></span><span className="tm-toggle is-on" aria-hidden="true" /></div>
        <p className="tm-label">{s.strip}</p>
        <ol className="tm-strip">
          {s.versions.map((v, i) => {
            const last = i === s.versions.length - 1;
            return <li key={v} className={last ? 'is-new' : i === s.versions.length - 2 ? 'is-prev' : ''} data-anchor={last ? '' : undefined} id={last ? 'neo-05' : undefined}>
              <b>{v}</b><small className="tm-current">{s.current}</small>
            </li>;
          })}
        </ol>
      </div>
    </div>
  </Scene>;
}

export function HelpScene({ w, status }) {
  const s = w.help;
  return <Scene kind="help" n={6} alt={s.alt} status={status}>
    <div className="tm-help">
      <div className="tm-panel">
        <p className="tm-win-title">{s.panel}</p>
        <span className="tm-thumb" aria-hidden="true"><i /></span>
        <p className="tm-label">{s.ask}</p>
        <p className="tm-input">{s.sample}</p>
        <p className="tm-checkline"><span className="tm-check is-checked">{tick}</span>{s.attach}</p>
        <p className="tm-send"><span className="tm-ui-btn is-ink" data-anchor id="neo-06">{s.send}</span><small>{s.reply}</small></p>
        <p className="tm-panel-foot">{s.foot} <u>{s.track}</u></p>
      </div>
      <Taskbar right={<><b className="tm-q">?</b><span>{s.clock}</span></>} />
    </div>
  </Scene>;
}

export function BusinessScene({ tab }) {
  const s = tab.scene;
  return <figure className="tm-scene is-biz">
    <div className="tm-scene-in">
      <div className="tm-screen">
        <div className="tm-win is-biz">
          <ul className="tm-tree">{s.tree.map((name, i) => <li key={name} className={i === 1 ? 'is-on' : i ? 'is-sub' : ''}>{name}</li>)}</ul>
          <ul className="tm-rules">{s.rules.map((name) => <li key={name}><span>{name}</span><span className="tm-toggle is-on" aria-hidden="true" /></li>)}</ul>
          <span className="tm-ui-btn is-ghost tm-export">{s.export}</span>
        </div>
      </div>
    </div>
    <figcaption className="visually-hidden">{tab.alt}</figcaption>
  </figure>;
}

export function SchoolScene({ tab }) {
  const s = tab.scene;
  return <figure className="tm-scene is-school">
    <div className="tm-scene-in">
      <div className="tm-screen">
        <p className="tm-win-title">{s.teacher}</p>
        <ul className="tm-lab">{Array.from({ length: 6 }, (_, i) => <li key={i} className={i === 4 ? 'is-locked' : ''}>
          {i === 4 ? <><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg><small>{s.locked}</small></> : <><i /><i /><i /></>}
        </li>)}</ul>
      </div>
    </div>
    <figcaption className="visually-hidden">{tab.alt}</figcaption>
  </figure>;
}

// December 2026 as the CaramOS lunar clock shows it (caramos_xfce_cc/lunar.py): [solar day, lunar text, red].
// 1 December 2026 is a Tuesday; the 10th is "mùng 2 tháng 11 năm Bính Ngọ".
const DEC_2026 = [[1, '23'], [2, '24'], [3, '25'], [4, '26'], [5, '27'], [6, '28'], [7, '29'], [8, '30'], [9, '1/11', 1], [10, '2'],
  [11, '3'], [12, '4'], [13, '5'], [14, '6'], [15, '7'], [16, '8'], [17, '9'], [18, '10'], [19, '11'], [20, '12'], [21, '13'],
  [22, '14'], [23, '15', 1], [24, '16'], [25, '17'], [26, '18'], [27, '19'], [28, '20'], [29, '21'], [30, '22'], [31, '23']];

export function VietScene({ v, photo }) {
  return <figure className="tm-scene is-viet">
    <div className="tm-scene-in">
      <div className="tm-screen">
        <img className="tm-wall" src={photo.srcSmall} srcSet={`${photo.srcSmall} 760w, ${photo.src} 1440w`} sizes="440px" width="760" height="317" alt="" loading="lazy" decoding="async" />
        <p className="tm-photo-cap">{v.caption}</p>
        <div className="tm-cal" aria-hidden="true">
          <p className="tm-cal-head">{v.calendar}</p>
          <div className="tm-cal-grid">
            {v.week.map((d) => <b key={d}>{d}</b>)}
            <span className="is-pad" />
            {DEC_2026.map(([d, l, red]) => <span key={d} className={`${d === 10 ? 'is-today' : ''}${red ? ' is-red' : ''}`}>{d}<small>{l}</small></span>)}
          </div>
        </div>
        <Taskbar right={<><b>V</b><span>10:24</span></>} />
      </div>
    </div>
    <figcaption className="visually-hidden">{v.alt}</figcaption>
  </figure>;
}
