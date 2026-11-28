import { useEffect, useState } from 'react';
import { playlists, YOUTUBE_CHANNEL } from '../data/youtube';
import './YouTubePlaylists.css';

const fromHash = () => Math.max(0, playlists.findIndex(p => '#' + p.id === location.hash));

export default function YouTubePlaylists() {
  const [index, setIndex] = useState(fromHash);
  useEffect(() => {
    const sync = () => { if (playlists.some(p => '#' + p.id === location.hash)) setIndex(fromHash()); };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const list = playlists[index];
  return <section id="videos" className="content-section yt-section">
    <div className="section-heading">
      <p className="eyebrow">KKC on YouTube</p>
      <h2>Videos • వీడియోలు</h2>
      <p>Watch the full playlists here. New videos appear automatically.</p>
    </div>
    <div className="yt-tabs" role="tablist" aria-label="Video playlists">
      {playlists.map((p, i) => <button key={p.id} id={p.id} type="button" role="tab" aria-selected={i === index} aria-controls="yt-player" onClick={() => setIndex(i)}>
        <span lang="te">{p.teluguTitle}</span> · {p.tab}
      </button>)}
    </div>
    <div className="yt-card" id="yt-player" role="tabpanel">
      <div className="yt-frame">
        <iframe key={list.listId} src={'https://www.youtube-nocookie.com/embed/videoseries?list=' + list.listId + '&rel=0'} title={list.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      </div>
      <div className="yt-info">
        <h3>{list.title}</h3>
        <p>{list.description}</p>
        <div className="yt-actions">
          <a className="yt-subscribe" href={YOUTUBE_CHANNEL + '?sub_confirmation=1'} target="_blank" rel="noopener noreferrer">▶ Subscribe</a>
          <a className="secondary-btn" href={'https://www.youtube.com/playlist?list=' + list.listId} target="_blank" rel="noopener noreferrer">Open full playlist ↗</a>
        </div>
      </div>
    </div>
  </section>;
}
