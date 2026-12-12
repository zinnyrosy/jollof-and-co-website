import { BUSINESS } from "../data/config";
import { formatPrice } from "./format";

// Builds a wa.me link. encodeURIComponent makes spaces, & and line breaks safe.
export function buildWhatsAppLink(message) {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Message for ordering one dish
export function dishOrderLink(dish) {
  const message = `Hello ${BUSINESS.shortName}! I would like to order ${dish.name} (${formatPrice(dish.price)}). Please confirm availability and delivery.`;
  return buildWhatsAppLink(message);
}

// General "Chat with us" link
export function chatLink() {
  return buildWhatsAppLink(
    `Hello ${BUSINESS.shortName}! I would like to make an enquiry.`,
  );
}
