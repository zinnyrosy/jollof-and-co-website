import WhatsAppButton from "../GeneralComponent/WhatsAppButton";
import { formatPrice } from "../../utils/format";
import { dishOrderLink } from "../../utils/whatsapp";
import "../../assets/css/modal.css";

function DishModal({ dish, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <img src={dish.image} alt={dish.name} className="modal-image" />

        <div className="modal-body">
          <h2>{dish.name}</h2>
          <p className="modal-category">{dish.category}</p>
          <p className="modal-price">{formatPrice(dish.price)}</p>
          <p className="modal-desc">{dish.description}</p>
          <WhatsAppButton text="Order on WhatsApp" link={dishOrderLink(dish)} />
        </div>
      </div>
    </div>
  );
}

export default DishModal;
