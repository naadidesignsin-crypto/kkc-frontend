import logo from '../assets/kkc-logo.png';
import './Contact.css';

const quickLinks = [
  { label: 'Events & programmes', href: '#events' },
  { label: 'Videos · YouTube', href: '#videos' },
  { label: 'Astrology consultation', href: '#astrology-booking' },
  { label: 'Customer reviews', href: '#customer-experiences' },
  { label: 'Write a review', href: '#customer-review' },
  { label: 'Stotras · Free PDF', href: '#stotras' },
];

export default function Contact() {
  return <footer id="contact" className="site-footer">
    <div className="section-wrap site-footer-grid">
      <div className="footer-brand">
        <img src={logo} alt="" width={56} height={56} />
        <div>
          <strong>Kundalini Kriya Chaitanyam</strong>
          <p>Devotional programmes, astrology guidance and community seva.</p>
        </div>
      </div>
      <nav className="footer-col" aria-label="Quick links">
        <h2>Explore</h2>
        {quickLinks.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
      </nav>
      <div className="footer-col">
        <h2>Contact Us</h2>
        <nav className="contact-direct-links" aria-label="Contact KKC">
          <a href="https://ig.me/m/Events_kkc" target="_blank" rel="noopener noreferrer" aria-label="Send KKC an Instagram DM at @Events_kkc">Instagram DM @Events_kkc</a>
          <a href="https://wa.me/917981041123" target="_blank" rel="noopener noreferrer">WhatsApp chat</a>
        </nav>
        <p className="footer-hours">Astrology calls: 2 PM – 9 PM IST</p>
      </div>
    </div>
    <div className="section-wrap footer-bottom">
      <span>© {new Date().getFullYear()} Kundalini Kriya Chaitanyam · kkcorg.com</span>
      <a href="#home">Back to top ↑</a>
    </div>
  </footer>;
}
