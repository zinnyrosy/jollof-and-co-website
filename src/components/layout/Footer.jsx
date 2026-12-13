import { BUSINESS } from "../../data/config";
import { chatLink } from "../../utils/whatsapp";
import "../../assets/css/footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h3>{BUSINESS.name}</h3>
          <p>{BUSINESS.tagline}</p>
        </div>

        <div>
          <h4>Visit us</h4>
          <p>{BUSINESS.address}</p>
          <p>{BUSINESS.phoneDisplay}</p>
        </div>

        <div>
          <h4>Opening hours</h4>
          <p>{BUSINESS.hours.weekdays}</p>
          <p>{BUSINESS.hours.sunday}</p>
        </div>

        <div>
          <h4>Follow us</h4>
          <a href={BUSINESS.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <p>
            <a href={chatLink()} target="_blank" rel="noreferrer">
              Chat with us on WhatsApp
            </a>
          </p>
        </div>
      </div>

      <p className="footer-copy">
        &copy; {year} {BUSINESS.name}. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
