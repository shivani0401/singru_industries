
import logo from "../assets/logo.png";

function Header() {
  return (
    <header className="site-header">
      <div className="header-container">

        <a href="/" className="brand">
          <img
            src={logo}
            alt="Singru Industries LLP"
            className="brand-logo"
          />

          <span className="brand-text">
            <span className="brand-name">SINGRU</span>
            <span className="brand-subtitle">INDUSTRIES LLP</span>
          </span>
        </a>

        <a
         href="https://wa.me/919423122292?text=Hello%20Singru%20Industries%20LLP!%20I%27d%20like%20to%20know%20more%20about%20your%20products."
          target="_blank"
          rel="noopener noreferrer"
          className="contact-button"
        >
          Contact Us ↗
        </a>
      </div>
    </header>
  );
}

export default Header;
