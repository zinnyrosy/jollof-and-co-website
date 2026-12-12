import { Link } from "react-router-dom";
import { chatLink } from "../../utils/whatsapp";
import WhatsAppButton from "../GeneralComponent/WhatsAppButton";

function CallToAction() {
  return (
    <section className="cta">
      <h2>Hungry? Order in one tap.</h2>
      <div className="hero-buttons">
        <Link to="/menu" className="order-btn">
          Order Now
        </Link>
        <WhatsAppButton
          text="Chat with us"
          link={chatLink()}
          variant="outline"
        />
      </div>
    </section>
  );
}

export default CallToAction;
