import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";
import "./Contact.css";

function Contact() {
  return (
    <>
      <section className="contact-hero">
        <div className="contact-overlay">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Get in touch with us anytime.</p>
        </div>
      </section>

      <section className="contact-container">

        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form>
            <input type="text" placeholder="Full Name" required />

            <input type="email" placeholder="Email Address" required />

            <input type="tel" placeholder="Phone Number" required />

            <input type="text" placeholder="Subject" required />

            <textarea
              rows="6"
              placeholder="Write your message..."
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>

        <div className="contact-info">

          <h2>Contact Information</h2>

          <div className="info-card">
            <FaMapMarkerAlt />
            <div>
              <h4>Address</h4>
              <p>123 Anna Salai, Chennai, Tamil Nadu</p>
            </div>
          </div>

          <div className="info-card">
            <FaPhoneAlt />
            <div>
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="info-card">
            <FaEnvelope />
            <div>
              <h4>Email</h4>
              <p>support@fashionbay.com</p>
            </div>
          </div>

          <div className="info-card">
            <FaClock />
            <div>
              <h4>Working Hours</h4>
              <p>Mon - Sat : 9 AM - 7 PM</p>
            </div>
          </div>
        </div>

      </section>

      <section className="map-section">
        <h2>Our Location</h2>

        <iframe
          title="Google Map"
          src="https://www.google.com/maps?q=Chennai&output=embed"
          loading="lazy"
        ></iframe>
      </section>

      {/* FAQ */}
      <section className="faq-section">

        <h2>Frequently Asked Questions</h2>

        <div className="faq-item">
          <h4>How long does delivery take?</h4>
          <p>Usually 3–7 business days.</p>
        </div>

        <div className="faq-item">
          <h4>Can I return my order?</h4>
          <p>Yes, within 7 days of delivery.</p>
        </div>

        <div className="faq-item">
          <h4>How can I contact support?</h4>
          <p>You can reach us by phone or email anytime.</p>
        </div>

      </section>

      <section className="newsletter">

        <h2>Subscribe to Our Newsletter</h2>

        <p>Get the latest offers and updates directly in your inbox.</p>

        <div className="newsletter-box">
          <input
            type="email"
            placeholder="Enter your email"
          />

          <button>
            Subscribe
          </button>
        </div>

      </section>
    </>
  );
}

export default Contact;