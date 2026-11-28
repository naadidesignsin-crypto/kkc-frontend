import { useEffect, useState } from 'react';
import logo from '../assets/kkc-logo.png';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Events', href: '#events' },
  { label: 'Videos', href: '#videos' },
  { label: 'Astrology', href: '#astrology-booking' },
  { label: 'Reviews', href: '#customer-experiences' },
  { label: 'Stotras', href: '#stotras' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    window.addEventListener('hashchange', () => setOpen(false), { once: true });
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  return <header className={open ? 'navbar navbar--open' : 'navbar'}>
    <a className="brand" href="#home" aria-label="KKC home">
      <img src={logo} alt="Kundalini Kriya Chaitanyam logo" className="brand-logo" />
      <span className="brand-text">Kundalini Kriya Chaitanyam</span>
    </a>
    <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="primary-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(o => !o)}>
      <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
    </button>
    <nav id="primary-nav" className="nav-links" aria-label="Primary navigation">
      {navItems.map(item => <a className="nav-link" key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
      <a className="nav-link nav-cta" href="#astrology-booking" onClick={() => setOpen(false)}>Book a consultation</a>
    </nav>
  </header>;
}
