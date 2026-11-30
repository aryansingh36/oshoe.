import { useState } from "react"
import "../css/Home.css"
import "../css/Contact.css"
import Footer from "../components/Footer"

const EMAIL = "arohsingh3@gmail.com"

const infoCards = [
  {
    icon: "📞",
    title: "+977 977777777",
    text: "Call us, or reach us on WhatsApp at +977 9802323052.",
    href: "tel:+9779849087688",
    action: "Call now",
  },
  {
    icon: "✉️",
    title: EMAIL,
    text: "Send us an email and our team will get back to you.",
    href: `mailto:${EMAIL}`,
    action: "Send email",
    featured: true,
  },
  {
    icon: "📍",
    title: "Balkhu, Kathmandu",
    text: "Visit our head office in Kathmandu, Nepal.",
    href: "https://www.google.com/maps/search/?api=1&query=Balkhu%2C+Kathmandu",
    action: "Open in maps",
  },
]

const offices = [
  { place: "Kathmandu, Nepal", phone: "+977 9802323052, 9849087688" },
  { place: "Gaur, Rautahat, Nepal", phone: "+977 9841440353" },
  { place: "Gewog, Dzongkhak, Samtse, Bhutan", phone: "+977 9849-087-688" },
  { place: "Delhi, India", phone: "+977 9849-087-688" },
  { place: "Bangalore, India", phone: "+977 9849-087-688" },
  { place: "Patna, India", phone: "+977 9849-087-688" },
]

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="home">

     
      <section className="contact-hero">
        <div className="contact-hero-inner">
          <span className="pill pill-light">Get In Touch</span>
          <h1>Contact Us</h1>
          <br />
          <p>
            Need to get in touch with the team? We're all ears. Reach out
            for a free consultation on clean energy, engineering and
            software projects.
          </p>
        </div>
      </section>

      {/* INFO CARDS */}
      <section className="contact-cards-section">
        <div className="section-inner contact-cards">
          {infoCards.map((c) => (
            <div
              className={`contact-card${c.featured ? " featured" : ""}`}
              key={c.title}
            >
              <div className="contact-card-icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <a
                href={c.href}
                className="contact-card-link"
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
              >
                {c.action} →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* OFFICES + MAP  |  FORM */}
      <section className="contact-main">
        <div className="section-inner contact-main-grid">

          <div className="contact-left">
            <h2 className="Heading2">Our Offices</h2>
            <p className="contact-muted">
              We work with clients across Nepal, Bhutan and India.
            </p>

            <ul className="office-list">
              {offices.map((o) => (
                <li key={o.place}>
                  <span className="office-dot" />
                  <div>
                    <strong>{o.place}</strong>
                    <span>{o.phone}</span>
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="location-title">Location :</h3>
            <div className="map-box">
              <iframe
                title="Oshoee location map"
                src="https://maps.google.com/maps?q=Tahachal%2C%20kathmandu&t=m&z=15&output=embed&iwloc=near"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="contact-right">
            <span className="pill">Contact Us</span>
            <h2 className="Heading2 form-heading">Request A Free Consulting</h2>

            <form className="contact-form" onSubmit={handleSubmit}>
              <label htmlFor="name">Full Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label htmlFor="email">Email *</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <label htmlFor="subject">Subject *</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                required
              />

              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Message"
                value={form.message}
                onChange={handleChange}
                required
              />

              <button type="submit" className="submit-btn">Submit Now</button>
            </form>
          </div>

        </div>
      </section>

      <Footer />

    </div>
  )
}

export default Contact
