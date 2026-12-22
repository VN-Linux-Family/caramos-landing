// The drawn screen of the Vietnam band: flat HTML in ink, paper and grey, with real text. The parts of CaramOS show real
// screenshots instead (ThuyMacHome.jsx).
import React from 'react';

function Taskbar({ right }) {
  return <div className="tm-taskbar" aria-hidden="true">
    <span className="tm-island is-start"><i /></span>
    <span className="tm-island is-mid"><i /><i /><i /><i /></span>
    <span className="tm-island is-end">{right}</span>
  </div>;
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
        {v.calendar && <div className="tm-cal" aria-hidden="true">
          <p className="tm-cal-head">{v.calendar}</p>
          <div className="tm-cal-grid">
            {v.week.map((d) => <b key={d}>{d}</b>)}
            <span className="is-pad" />
            {DEC_2026.map(([d, l, red]) => <span key={d} className={`${d === 10 ? 'is-today' : ''}${red ? ' is-red' : ''}`}>{d}<small>{l}</small></span>)}
          </div>
        </div>}
        <Taskbar right={<>{v.calendar && <b>V</b>}<span>10:24</span></>} />
      </div>
    </div>
    <figcaption className="visually-hidden">{v.alt}</figcaption>
  </figure>;
}
