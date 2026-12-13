import { useState } from "react";
import { NavLink } from "react-router-dom";
import { BUSINESS } from "../../data/config";
import { chatLink } from "../../utils/whatsapp";
import "../../assets/css/navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
        {BUSINESS.shortName}
      </NavLink>

      <button
        className="navbar-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <ul className={`navbar-links ${menuOpen ? "show" : ""}`}>
        <li>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/menu" onClick={closeMenu}>
            Menu
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </li>
        <li>
          <a
            href={chatLink()}
            target="_blank"
            rel="noreferrer"
            className="navbar-order"
          >
            Order on WhatsApp
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
