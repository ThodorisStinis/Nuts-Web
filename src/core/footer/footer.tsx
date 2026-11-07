import { Link } from "react-router-dom";
import { footerMenuButtons, footerInfoButtons } from "./footer.config";

function Footer() {
  return (
    <nav className="footer-nav-container">
      <ul className="footer-menu-list">
        {footerMenuButtons.map((btn) => (
          <Link
            key={btn.id}
            to={btn.navigateUrl || ""}
            onClick={() => window.scrollTo(0, 0)}
          >
            {btn.title}
          </Link>
        ))}
      </ul>

      <ul className="footer-info-list">
        {footerInfoButtons.map((btn) => (
          <Link
            key={btn.id}
            to={btn.navigateUrl || ""}
            onClick={() => window.scrollTo(0, 0)}
          >
            {btn.title}
          </Link>
        ))}
      </ul>

      <div className="footer-contact-container">
        <p>۩ Ανδρέα Παπανδρέου 62, 56334</p>
        <p>☏ +30 2310 766269</p>
        <p>✉️ nikopolidouNuts@gmail.com</p>
        <p>🛜 www.nikopolidouNuts.gr</p>
        <p>⏲ Δευτ. - Παρ.: 09.00-21.00</p>
        <p>⏲ Σαβ. - Κυρ.: Κλειστά</p>
      </div>
    </nav>
  );
}

export default Footer;
