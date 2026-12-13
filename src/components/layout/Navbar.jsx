import { NavLink } from "react-router-dom";
import { BUSINESS } from "../../data/config";
import { chatLink } from "../../utils/whatsapp";
import "../../assets/css/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-logo">
        {BUSINESS.shortName}
      </NavLink>

      <ul className="navbar-links">
        <li>
          <NavLink to="/" end>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/menu">Menu</NavLink>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
        <li>
          <NavLink to="/contact">Contact</NavLink>
        </li>
      </ul>

      <a
        href={chatLink()}
        target="_blank"
        rel="noreferrer"
        className="navbar-order"
      >
        Order on WhatsApp
      </a>
    </nav>
  );
}

export default Navbar;
