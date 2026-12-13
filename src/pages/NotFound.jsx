import { Link } from "react-router-dom";
import "../assets/css/notfound.css";
import { usePageTitle } from "../utils/usePageTitle";

function Menu() {
  usePageTitle("Menu");
  return (
    <section className="notfound">
      <h1>404</h1>
      <h2>Oops! This page is not on our menu.</h2>
      <p>The address you typed does not exist. Let us take you back home.</p>
      <Link to="/" className="order-btn">
        Back to Home
      </Link>
    </section>
  );
}

export default NotFound;
