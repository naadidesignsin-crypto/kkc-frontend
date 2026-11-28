import { stotras } from '../data/stotras';
import './Stotras.css';

export default function Stotras() {
  return <section id="stotras" className="content-section section-wrap stotras-section">
    <div className="section-heading">
      <p className="eyebrow">Stotras · Free PDF</p>
      <h2>స్తోత్రాలు • ఉచిత PDF</h2>
      <p>Read, print or save these stotras for your daily parayana. Free to download and share.</p>
    </div>
    <div className="stotra-grid">
      {stotras.map(s => <article className="stotra-card" key={s.id} id={s.id}>
        <span className="stotra-icon" aria-hidden="true">📜</span>
        <h3 lang="te">{s.title}</h3>
        <p className="stotra-en">{s.englishTitle}</p>
        <p className="stotra-desc" lang="te">{s.description}</p>
        <div className="stotra-actions">
          <a className="primary-btn" href={s.pdf} target="_blank" rel="noopener">PDF చదవండి ↗</a>
          <a className="secondary-btn" href={s.pdf} download>డౌన్‌లోడ్ ⬇</a>
        </div>
        <p className="stotra-meta">PDF · {s.pages} pages · Telugu</p>
      </article>)}
    </div>
  </section>;
}
