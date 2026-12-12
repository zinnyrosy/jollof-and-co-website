const REVIEWS = [
  {
    name: "Chioma A.",
    text: "The party jollof is the best I have had in Lekki. Delivery was quick and the food was still hot.",
  },
  {
    name: "Tunde B.",
    text: "Ordering on WhatsApp took less than a minute. The egusi and pounded yam tasted like home.",
  },
  {
    name: "Amaka O.",
    text: "Great prices and generous portions. I order for my whole office every Friday.",
  },
];

function Testimonials() {
  return (
    <section className="section section-alt">
      <h2 className="section-title">What Our Customers Say</h2>
      <div className="reasons-grid">
        {REVIEWS.map((review) => (
          <div key={review.name} className="reason-card">
            <p>"{review.text}"</p>
            <h3 className="review-name">{review.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;

