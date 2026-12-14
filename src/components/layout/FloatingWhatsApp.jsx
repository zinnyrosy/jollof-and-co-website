import { chatLink } from "../../utils/whatsapp";
import "../../assets/css/floating.css";

function FloatingWhatsApp() {
  return (
    <a
      href={chatLink()}
      target="_blank"
      rel="noreferrer"
      className="floating-wa"
      aria-label="Chat with us on WhatsApp"
    >
      Chat with us
    </a>
  );
}

export default FloatingWhatsApp;
