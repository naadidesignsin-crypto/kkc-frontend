import logo from '../assets/kkc-logo.png';

import { useState } from 'react';
import { karthikaPosters, margashiraContent as M } from '../data/karthikaEvent';

// Margashirsha Masam 2026 invitation: the poster artwork beside the same Telugu copy as selectable text.
function MainInvitation({ poster }: { poster: typeof karthikaPosters[number] }) {
  return <article className="karthika-main-invitation margashira-invitation" lang="te" aria-label="మార్గశీర్ష మాసం · శ్రీ లక్ష్మీనారాయణ ఆరాధన">
    <header className="karthika-main-heading margashira-heading">
      <img className="karthika-main-logo" src={logo} alt="KKC logo" width="64" height="55" />
      <div><span className="karthika-main-brand" lang="en">KUNDALINI KRIYA CHAITANYAM</span>
        <h3>మార్గశీర్ష మాసం · శ్రీ లక్ష్మీనారాయణ ఆరాధన</h3>
        <span className="karthika-main-year" lang="en">MARGASHIRSHA MASAM 2026</span></div>
      <span className="karthika-main-om" aria-hidden="true">ॐ</span>
    </header>
    <div className="margashira-body">
      <img className="margashira-poster" src={poster.image} alt={poster.alt} width="1440" height="2560" />
      <div className="margashira-copy">
        <p className="margashira-label">పారాయణాలు</p>
        <ul className="margashira-chips">{M.parayanams.map(name => <li key={name}>{name}</li>)}</ul>
        <p className="margashira-text">{M.sankalpa}</p>
        <p className="margashira-lead">{M.lead}</p>
        <blockquote className="margashira-sloka">{M.sloka.map(line => <span key={line}>{line}</span>)}</blockquote>
        <ul className="margashira-benefits">{M.benefits.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="margashira-closing">{M.closing}</p>
        <p className="margashira-contact" lang="en">
          <a href={'tel:' + M.phone.replace(/\s/g, '')}>Call {M.phone}</a>
          <a href="https://ig.me/m/Events_kkc" target="_blank" rel="noopener noreferrer">Instagram @Events_kkc</a>
          <span>www.kkcorg.com</span>
        </p>
      </div>
    </div>
  </article>;
}

export default function KarthikaPosters({ compact = false, initialIndex = 0, onExpand }: {
  compact?: boolean; initialIndex?: number; onExpand?: (index: number) => void;
}) {
  const [index, setIndex] = useState(initialIndex);
  const poster = karthikaPosters[index] || karthikaPosters[0];
  return <div className={(compact ? 'karthika-posters karthika-posters--compact' : 'karthika-posters') + ' karthika-posters--main'}>
    {(karthikaPosters.length > 1 || (!compact && onExpand)) && <div className="karthika-poster-toolbar">
      {karthikaPosters.length > 1 && <div className="karthika-poster-tabs" role="group" aria-label="Programme posters">
        {karthikaPosters.map((item, i) => <button key={item.id} type="button"
          aria-pressed={i === index} onClick={() => setIndex(i)}>{item.title} <span lang="te">{item.teluguTitle}</span></button>)}
      </div>}
      {!compact && onExpand && <button className="karthika-expand" type="button" onClick={() => onExpand(index)}>View full screen ↗</button>}
    </div>}
    <div className="karthika-viewer-scroll" key={poster.id} tabIndex={compact ? 0 : undefined} role="region" aria-label={poster.title + ' details'}>
      <MainInvitation poster={poster} />
    </div>
    <a className="karthika-main-download" href={poster.image} download="KKC-Margashira-2026-Poster.jpg">Download poster / పోస్టర్ డౌన్‌లోడ్ ↓</a>
  </div>;
}
