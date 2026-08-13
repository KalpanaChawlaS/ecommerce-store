import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Loader from "../../components/Loader/Loader";
import "swiper/css";

import "./Home.css";

function Home() {
  const [products, setProducts] =
    useState([]);
  const [loading,setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://fakestoreapi.com/products"
    )
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.slice(0, 8));
        setLoading(false);
     })
      .catch((err) => {
        console.log(err);
        setLoading(false);
  });
  }, []);
  if(loading) {
        return <Loader />;
      }

  return (
    <>
      

      <section className="hero">
        <div className="hero-overlay">
        <div className="hero-content">
          <h1>
            Discover Amazing Products
          </h1>

          <p>
            Shop the latest fashion,
            electronics, jewelry and
            much more.
          </p>

          <Link to="/shop">
            <button className="shop-btn">
              Shop Now
            </button>
          </Link>
        </div>
        </div>
      </section>

      <section className="trending">
        <h2>
          🔥 Trending Products
        </h2>

        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={true}
          spaceBetween={15}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            576: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 2,
            },
            992: {
              slidesPerView: 3,
            },
            1200: {
              slidesPerView: 4,
            },
          }}
        >
          {products.map((item) => (
            <SwiperSlide
              key={item.id}
            >
              <div className="slide-card">
                <img
                  src={item.image}
                  alt={item.title}
                />

                <h4>
                  {item.title.slice(
                    0,
                    25
                  )}
                  ...
                </h4>

                <p>
                  ₹
                  {Math.round(
                    item.price * 85
                  )}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    

<section className="categories">
  <h2>Shop By Category</h2>

  <div className="category-grid">
    <div className="category-card">
      👕
      <h3>Fashion</h3>
    </div>

    <div className="category-card">
      💻
      <h3>Electronics</h3>
    </div>

    <div className="category-card">
      💍
      <h3>Jewelry</h3>
    </div>

    <div className="category-card">
      👞
      <h3>Footwear</h3>
    </div>
  </div>
</section>

<section className="features">
  <h2>Why Choose Us?</h2>

  <div className="feature-grid">

    <div className="feature-card">
      🚚
      <h3>Free Shipping</h3>
      <p>
        Free delivery on all orders.
      </p>
    </div>

    <div className="feature-card">
      💳
      <h3>Secure Payment</h3>
      <p>
        100% secure payment gateway.
      </p>
    </div>

    <div className="feature-card">
      🔄
      <h3>Easy Returns</h3>
      <p>
        Hassle-free return policy.
      </p>
    </div>

    <div className="feature-card">
      📞
      <h3>24/7 Support</h3>
      <p>
        Dedicated customer support.
      </p>
    </div>

  </div>
</section>

<section className="newsletter">
  <h2>
    Subscribe To Newsletter
  </h2>

  <p>
    Get latest offers and updates.
  </p>

  <div className="newsletter-box">
    <input
      type="email"
      placeholder="Enter Email"
    />

    <button>
      Subscribe
    </button>
  </div>
</section>
    </>
  );
}

export default Home;