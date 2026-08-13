import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import Loader from "../../components/Loader/Loader";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading,setLoading]= useState(true);
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(( ) => {
        setLoading(false);
      });
  }, [id]);
  if (loading) {
    return <Loader/>
  }

  if (!product) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Loading...
      </h2>
    );
  }

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleCart = () => {
    addToCart({
      ...product,
      quantity,
    });

    toast.success("Product added to cart");
  };

  const handleWishlist = () => {
    addToWishlist(product);

    toast.success("Added to wishlist");
  };

  return (
    <section className="product-details">

      <div className="product-image">
        <img
          src={product.image}
          alt={product.title}
        />
      </div>

      <div className="product-info">

        <span className="category">
          {product.category}
        </span>

        <h1>{product.title}</h1>

        <div className="rating">
          ⭐ {product.rating.rate} ({product.rating.count} Reviews)
        </div>

        <h2 className="price">
          ₹{Math.round(product.price * 85)}
        </h2>

        <p className="description">
          {product.description}
        </p>

        <p className="stock">
          ✅ In Stock
        </p>

        <p className="delivery">
          🚚 Free Delivery
        </p>

        {/* Quantity */}

        <div className="quantity-box">

          <button onClick={decrease}>
            -
          </button>

          <span>{quantity}</span>

          <button onClick={increase}>
            +
          </button>

        </div>

        <div className="buttons">

          <button
            className="cart-btn"
            onClick={handleCart}
          >
            Add To Cart
          </button>

          <button
            className="wish-btn"
            onClick={handleWishlist}
          >
            ❤️ Wishlist
          </button>

        </div>

        <Link to="/shop">
          <button className="back-btn">
            ← Back to Shop
          </button>
        </Link>

      </div>

    </section>
  );
}

export default ProductDetails;