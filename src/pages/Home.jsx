import { Link } from "react-router-dom";
import { BUSINESS } from "../data/config";
import { chatLink } from "../utils/whatsapp";
import WhatsAppButton from "../components/GeneralComponent/WhatsAppButton";
import FeaturedDishes from "../components/homeComponent/FeaturedDishes";
import WhyChooseUs from "../components/homeComponent/WhyChooseUs";
import OpeningHours from "../components/homeComponent/OpeningHours";
import Testimonials from "../components/homeComponent/Testimonials";
import CallToAction from "../components/homeComponent/CallToAction";
import "../assets/css/home.css";
import OpenBadge from "../components/GeneralComponent/OpenBadge";
import { usePageTitle } from "../utils/usePageTitle";

function Menu() {
  usePageTitle("Menu");
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <OpenBadge />
          <h1>{BUSINESS.name}</h1>
          <p className="hero-tagline">{BUSINESS.tagline}</p>
          <p className="hero-text">
            Nigerian classics, cooked fresh and delivered hot across Lekki and
            Ajah. Dine in, take away, or order in one tap.
          </p>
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
        </div>
      </section>

      <FeaturedDishes />
      <WhyChooseUs />
      <OpeningHours />
      <Testimonials />
      <CallToAction />
    </>
  );
}

export default Home;
