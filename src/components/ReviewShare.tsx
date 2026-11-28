import { useState } from 'react';

export const REVIEW_URL = 'https://www.kkcorg.com/review';
const SHARE_TEXT = 'KKC తో మీ సంప్రదింపు అనుభవాన్ని పంచుకోండి 🙏 / Please share your KKC consultation feedback: ' + REVIEW_URL;

// One-tap ways to open or pass on the review form link (kkcorg.com/review).
export default function ReviewShare({ showWrite = true }: { showWrite?: boolean }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(REVIEW_URL); setCopied(true); setTimeout(() => setCopied(false), 2500); }
    catch { window.prompt('Copy this review link', REVIEW_URL); }
  }
  async function share() {
    if (navigator.share) { try { await navigator.share({ title: 'KKC review', text: SHARE_TEXT }); return; } catch { return; } }
    window.open('https://wa.me/?text=' + encodeURIComponent(SHARE_TEXT), '_blank', 'noopener');
  }
  return <div className="review-share">
    {showWrite && <a className="primary-btn" href="#customer-review">⭐ Write a review / రివ్యూ ఇవ్వండి</a>}
    <button type="button" className="secondary-btn" onClick={share}>Share review link ↗</button>
    <button type="button" className="secondary-btn" onClick={copy}>{copied ? 'Link copied ✓' : 'Copy link'}</button>
    <span className="review-share-url">kkcorg.com/review</span>
  </div>;
}
