import { Link } from 'react-router-dom';
import Brand from './Brand';

export default function Footer({ settings }: { settings: () => void }) {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-links">
          <div>
            <Brand />
            <p>
              Canadian education and visa support
              <br />
              from Dehiwala, Sri Lanka.
            </p>
          </div>
          <div>
            <strong>Study</strong>
            <Link to="/study-in-canada">Study in Canada</Link>
            <Link to="/programs">Programs & PGWP</Link>
            <Link to="/student-loans">Student loans</Link>
            <Link to="/flight-plan">How to apply</Link>
          </div>
          <div>
            <strong>Visa services</strong>
            <Link to="/study-permit">Study permits</Link>
            <Link to="/visitor-visa">Visitor visas</Link>
            <Link to="/services">All services</Link>
            <Link to="/apply">Free assessment</Link>
          </div>
          <div>
            <strong>Canadian.lk</strong>
            <Link to="/about">About us & partners</Link>
            <Link to="/contact">Contact us</Link>
            <a href="tel:+94117310103">+94 11 731 0103</a>
            <a href="mailto:info@canadian.lk">info@canadian.lk</a>
          </div>
        </div>
        <div className="fine">
          <span>© {new Date().getFullYear()} Canadian.lk</span>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <button onClick={settings}>Cookie settings</button>
          <span>Design by Ravana Industries</span>
        </div>
      </div>
    </footer>
  );
}
