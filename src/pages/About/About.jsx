import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <>
      
      <section className="about-hero">
        <div className="about-overlay">
          <h1>About Our Store</h1>
          <p>
            Making Online Shopping Easy, Secure & Affordable.
          </p>

          <Link to="/shop">
            <button className="about-btn">
              Shop Now
            </button>
          </Link>
        </div>
      </section>

      <section className="about-story">
        <h2>Our Story</h2>

        <p>
          We started our journey with a simple mission to make online shopping
          easy, affordable, and enjoyable for everyone. Our store offers quality
          fashion, electronics, jewelry, and much more at the best prices.
        </p>
      </section>

      <section className="mission-section">
        <div className="mission-card">
          <h2>🎯 Our Mission</h2>

          <p>
            To provide quality products with affordable pricing, secure payment,
            fast delivery, and excellent customer service.
          </p>
        </div>

        <div className="mission-card">
          <h2>🚀 Our Vision</h2>

          <p>
            To become one of the most trusted online shopping destinations for
            customers across the world.
          </p>
        </div>
      </section>

      <section className="why-us">
        <h2>Why Choose Us?</h2>

        <div className="why-grid">
          <div className="why-card">
            <h3>🚚</h3>
            <h4>Free Shipping</h4>
            <p>Free delivery on eligible orders.</p>
          </div>

          <div className="why-card">
            <h3>🔒</h3>
            <h4>Secure Payment</h4>
            <p>100% secure payment gateway.</p>
          </div>

          <div className="why-card">
            <h3>📦</h3>
            <h4>Quality Products</h4>
            <p>Premium quality products at the best price.</p>
          </div>

          <div className="why-card">
            <h3>🔄</h3>
            <h4>Easy Returns</h4>
            <p>Simple and hassle-free return policy.</p>
          </div>

          <div className="why-card">
            <h3>📞</h3>
            <h4>24/7 Support</h4>
            <p>Friendly customer support anytime.</p>
          </div>

          <div className="why-card">
            <h3>💰</h3>
            <h4>Best Prices</h4>
            <p>Affordable products with amazing offers.</p>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="stat-box">
          <h2>10K+</h2>
          <p>Happy Customers</p>
        </div>

        <div className="stat-box">
          <h2>500+</h2>
          <p>Products</p>
        </div>

        <div className="stat-box">
          <h2>150+</h2>
          <p>Brands</p>
        </div>

        <div className="stat-box">
          <h2>4.8★</h2>
          <p>Customer Rating</p>
        </div>
      </section>

      <section className="reviews">
        <h2>Customer Reviews</h2>

        <div className="review-grid">
          <div className="review-card">
            ⭐⭐⭐⭐⭐
            <p>
              Amazing shopping experience with fast delivery and excellent
              quality.
            </p>

            <h4>- Priya</h4>
          </div>

          <div className="review-card">
            ⭐⭐⭐⭐⭐
            <p>
              Best online store. Secure payment and affordable prices.
            </p>

            <h4>- Rahul</h4>
          </div>

          <div className="review-card">
            ⭐⭐⭐⭐⭐
            <p>
              Customer support was very helpful. Highly recommended.
            </p>

            <h4>- Anjali</h4>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <h2>Ready To Start Shopping?</h2>

        <p>
          Browse our latest collections and enjoy the best deals today.
        </p>

        <Link to="/shop">
          <button className="about-btn">
            Start Shopping
          </button>
        </Link>
      </section>
    </>
  );
}

export default About;