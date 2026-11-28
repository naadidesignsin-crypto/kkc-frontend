import './Contact.css';

export default function Contact() {
  return <footer id="contact" className="site-footer">
    <div className="section-wrap site-footer-content">
      <h2>Contact Us</h2>
      <nav className="contact-direct-links" aria-label="Contact KKC">
        <a href="https://ig.me/m/Events_kkc" target="_blank" rel="noopener noreferrer" aria-label="Send KKC an Instagram DM at @Events_kkc">Instagram DM @Events_kkc</a>
        <a href="https://wa.me/917981041123" target="_blank" rel="noopener noreferrer">WhatsApp chat</a>
        <a href="https://www.instagram.com/kundalinikriyachaitanyam/" target="_blank" rel="noopener noreferrer" aria-label="KKC Instagram: kundalinikriyachaitanyam">@kundalinikriyachaitanyam</a>
      </nav>
    </div>
  </footer>;
}
