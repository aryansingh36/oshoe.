import "../css/Home.css"
import { services } from "../pages/Services"

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-inner footer-grid">
        <div>
          <h3>OSHOEE</h3>
          <p>
            Offering transmission, distribution and energy trading. Our core
            business is to generate, transmit and distribute electricity.
          </p>
        </div>

        <div>
          <h4>Major Services</h4>
          <ul>
            {services.filter((s) => s.major).map((s) => (
              <li key={s.title}>{s.title}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Additional Services</h4>
          <ul>
            {services.filter((s) => !s.major).map((s) => (
              <li key={s.title}>{s.title}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            <li>Balkhu, Kathmandu</li>
            <li>+977 9849087688 / +977 9802323052 (WhatsApp)</li>
            <li>info.oseen@gmail.com</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Oshoee. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer