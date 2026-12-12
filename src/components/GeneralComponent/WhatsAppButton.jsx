function WhatsAppButton({ text, link, variant = "primary" }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className={`wa-btn wa-btn-${variant}`}
    >
      {text}
    </a>
  );
}

export default WhatsAppButton;
