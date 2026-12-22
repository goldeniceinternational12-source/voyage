import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <a href="/" className="footer-logo">
            VOYAGE<span>.</span>
          </a>

          <p>
            Discover more. Travel further. Explore beautiful destinations
            and create unforgettable memories around the world.
          </p>

          <div className="footer-socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">IG</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">FB</a>
            <a href="https://x.com/" target="_blank" rel="noreferrer">X</a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <a href="/">Home</a>
          <a href="/destinations">Destinations</a>
          <a href="/about">About Us</a>
          <a href="/plan-trip">Plan Your Trip</a>
        </div>

        <div className="footer-links">
          <h3>Popular Destinations</h3>
          <a href="/destinations">Africa</a>
          <a href="/destinations">Europe</a>
          <a href="/destinations">Asia</a>
          <a href="/destinations">Middle East</a>
        </div>

        <div className="footer-contact">
          <h3>Get In Touch</h3>
          <p>📍 Nigeria</p>
          <p>☎ Contact us for enquiries</p>
          <p>✉ hello@voyage.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Voyage. All rights reserved.</p>
        <p>DISCOVER MORE. TRAVEL FURTHER.</p>
      </div>
    </footer>
  );
}

export default Footer;
