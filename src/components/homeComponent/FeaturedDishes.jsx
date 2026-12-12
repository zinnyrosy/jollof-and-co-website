import { Link } from "react-router-dom";
import { DISHES } from "../../data/dishes";
import DishCard from "../menuComponent/DishCard";

function FeaturedDishes() {
  const featured = DISHES.filter((dish) => dish.popular);

  return (
    <section className="section">
      <h2 className="section-title">Our Popular Dishes</h2>
      <div className="featured-grid">
        {featured.map((dish) => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
      <div className="section-action">
        <Link to="/menu" className="order-btn">
          See Full Menu
        </Link>
      </div>
    </section>
  );
}

export default FeaturedDishes;
