import { BUSINESS } from "../../data/config";

function OpeningHours() {
  return (
    <section className="section">
      <h2 className="section-title">Opening Hours</h2>
      <div className="hours-box">
        <p>{BUSINESS.hours.weekdays}</p>
        <p>{BUSINESS.hours.sunday}</p>
      </div>
    </section>
  );
}

export default OpeningHours;
