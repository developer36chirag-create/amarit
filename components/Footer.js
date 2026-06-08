'use client';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        
        <div className="footer__cta">
          <div className="footer__cta-text">
            <h3 className="footer__cta-title">Ready to Taste the Tradition?</h3>
            <p className="footer__cta-subtitle">Order online for rapid pickup/delivery or reserve your table in the South Loop today.</p>
          </div>
          <div className="footer__cta-actions">
            <a href="#menu" className="btn btn--primary">ORDER ONLINE</a>
            <a href="#location" className="btn btn--secondary">RESERVE TABLE</a>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <h4 className="footer__logo">Amarit</h4>
            <p className="footer__description">
              Bringing premium authentic Thai culinary masterpieces and high-tier traditional sushi art directly to Chicago’s discerning palates for over three generations.
            </p>
          </div>

          <div className="footer__links-col">
            <h5 className="footer__heading">Navigation</h5>
            <ul className="footer__links">
              <li><a href="#menu">Our Menu</a></li>
              <li><a href="#story">Our Story</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#catering">Catering</a></li>
              <li><a href="#location">Find Us</a></li>
            </ul>
          </div>

          <div className="footer__links-col">
            <h5 className="footer__heading">Connect</h5>
            <ul className="footer__links">
              <li><a href="#instagram">Instagram</a></li>
              <li><a href="#facebook">Facebook</a></li>
              <li><a href="https://google.com" target="_blank" rel="noopener noreferrer">Google Maps</a></li>
              <li><a href="https://yelp.com" target="_blank" rel="noopener noreferrer">Yelp Reviews</a></li>
            </ul>
          </div>

          <div className="footer__links-col">
            <h5 className="footer__heading">Contact Info</h5>
            <p className="footer__info-text">600 S Dearborn St<br />Chicago, IL 60605</p>
            <p className="footer__info-text footer__info-text--highlight">(312) 639-3179</p>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">&copy; {currentYear} Amarit Thai & Sushi. All Rights Reserved.</p>
          <p className="footer__credits">Designed to Premium Perfection</p>
        </div>

      </div>
    </footer>
  );
}