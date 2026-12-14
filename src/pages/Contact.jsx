import { useState } from "react";
import { BUSINESS } from "../data/config";
import { chatLink } from "../utils/whatsapp";
import WhatsAppButton from "../components/GeneralComponent/WhatsAppButton";
import "../assets/css/contact.css";
import { usePageTitle } from "../utils/usePageTitle";

function Contact() {
  usePageTitle("Contact");
  const [form, setForm] = useState({ name: "", contact: "", message: "" });
  const [status, setStatus] = useState(""); // "", "sending", "success", "error"
  const [error, setError] = useState("");

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // Block empty submissions
    if (!form.name.trim() || !form.contact.trim() || !form.message.trim()) {
      setError("Please fill in all the fields.");
      return;
    }

    setError("");
    setStatus("sending");

    try {
      const response = await fetch(
        `https://formspree.io/f/${BUSINESS.formspreeId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(form),
        },
      );

      if (response.ok) {
        setStatus("success");
        setForm({ name: "", contact: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="contact-page">
      <h1 className="contact-title">Contact Us</h1>

      <div className="contact-grid">
        <div className="contact-info">
          <h2>Get in touch</h2>
          <p>
            <strong>Call:</strong>{" "}
            <a href={`tel:${BUSINESS.phoneLink}`}>{BUSINESS.phoneDisplay}</a>
          </p>
          <p>
            <strong>Address:</strong> {BUSINESS.address}
          </p>
          <p>
            <strong>Hours:</strong> {BUSINESS.hours.weekdays}.{" "}
            {BUSINESS.hours.sunday}
          </p>
          <p>
            <strong>Instagram:</strong>{" "}
            <a href={BUSINESS.instagram} target="_blank" rel="noreferrer">
              @jollofandco
            </a>
          </p>
          <WhatsAppButton text="Chat with us" link={chatLink()} />
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <h2>Send a message</h2>

          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
          />

          <label htmlFor="contact">Email or phone</label>
          <input
            id="contact"
            name="contact"
            type="text"
            value={form.contact}
            onChange={handleChange}
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={form.message}
            onChange={handleChange}
          />

          {error && <p className="form-error">{error}</p>}
          {status === "success" && (
            <p className="form-success">
              Thank you! Your message has been sent.
            </p>
          )}
          {status === "error" && (
            <p className="form-error">
              Something went wrong. Please try again.
            </p>
          )}

          <button
            type="submit"
            className="form-btn"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
        </form>
      </div>

      <iframe
        title="Map showing Jollof & Co. Kitchen in Lekki, Lagos"
        className="contact-map"
        src="https://www.google.com/maps?q=Lekki,Lagos&output=embed"
        loading="lazy"
      ></iframe>
    </section>
  );
}

export default Contact;
