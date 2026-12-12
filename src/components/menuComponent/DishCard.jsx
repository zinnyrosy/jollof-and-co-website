import WhatsAppButton from "../GeneralComponent/WhatsAppButton";
import { formatPrice } from "../../utils/format";
import { dishOrderLink } from "../../utils/whatsapp";
import "../../assets/css/dishcard.css";

function DishCard({ dish, onOpen }) {
  return (
    <article className="dish-card">
      <img
        src={dish.image}
        alt={dish.name}
        className="dish-image"
        onClick={onOpen}
      />
      <div className="dish-body">
        <h3 className="dish-name" onClick={onOpen}>
          {dish.name}
        </h3>
        <p className="dish-price">{formatPrice(dish.price)}</p>
        <p className="dish-desc">{dish.description}</p>
        <WhatsAppButton text="Order on WhatsApp" link={dishOrderLink(dish)} />
      </div>
    </article>
  );
}

export default DishCard;
