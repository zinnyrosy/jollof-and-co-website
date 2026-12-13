import { Link } from "react-router-dom";
import { BUSINESS } from "../data/config";
import { usePageTitle } from "../utils/usePageTitle";
import "../assets/css/about.css";

const HIGHLIGHTS = [
  {
    icon: "🍲",
    title: "Cooked to order",
    text: "Every pot is made fresh, never reheated all day.",
  },
  {
    icon: "🌶️",
    title: "Authentic flavour",
    text: "Recipes passed down through our families in Lagos.",
  },
  {
    icon: "🛵",
    title: "Delivered hot",
    text: "Fast delivery across Lekki and Ajah.",
  },
];

function About() {
  usePageTitle("About");

  return (
    <section className="about-page">
      <h1 className="about-title">About {BUSINESS.shortName}</h1>

      <div className="about-story">
        <img
          src="/images/kitchen.jpg"
          alt="Our kitchen team preparing food"
          className="about-image"
        />
        <div>
          <p>
            Jollof &amp; Co. Kitchen started with one simple idea: office
            workers, students and families in Lagos deserve proper Nigerian
            food, ready fast, without the stress of cooking after a long day.
          </p>
          <p>
            Today we serve rice dishes, soups with swallow, grills, small chops
            and drinks, for dine-in, takeaway and delivery. Everything is cooked
            fresh, and you can order in one tap on WhatsApp.
          </p>
        </div>
      </div>

      <h2 className="about-sub">What makes us special</h2>
      <div className="highlights">
        {HIGHLIGHTS.map((item) => (
          <div key={item.title} className="highlight-card">
            <span className="highlight-icon">{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <h2 className="about-sub">Opening hours</h2>
      <table className="hours-table">
        <tbody>
          <tr>
            <td>Monday to Saturday</td>
            <td>10:00 am to 9:00 pm</td>
          </tr>
          <tr>
            <td>Sunday</td>
            <td>12:00 pm to 8:00 pm</td>
          </tr>
        </tbody>
      </table>

      <div className="about-cta">
        <Link to="/menu" className="order-btn">
          See Our Menu
        </Link>
      </div>
    </section>
  );
}

export default About;
