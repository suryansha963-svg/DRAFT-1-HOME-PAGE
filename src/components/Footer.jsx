import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="footer-logo">FROSH <span>2025</span></div>
          <div className="footer-copy">
            © 2025 FROSH. ALL RIGHTS RESERVED. ENGINEERED FOR THE FUTURE.
          </div>
        </div>
        <div className="footer-links">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/sponsors">Sponsorships</Link>
        </div>
      </div>
    </footer>
  );
}
