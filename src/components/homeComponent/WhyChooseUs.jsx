const REASONS = [
  {
    title: "Fresh Ingredients",
    text: "Every dish is cooked to order with fresh ingredients.",
  },
  {
    title: "Fast Delivery",
    text: "Hot meals delivered across Lekki and Ajah.",
  },
  {
    title: "Affordable Prices",
    text: "Tasty Nigerian classics that will not stretch your budget.",
  },
];

function WhyChooseUs() {
  return (
    <section className="section section-alt">
      <h2 className="section-title">Why Choose Us</h2>
      <div className="reasons-grid">
        {REASONS.map((reason) => (
          <div key={reason.title} className="reason-card">
            <h3>{reason.title}</h3>
            <p>{reason.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;
