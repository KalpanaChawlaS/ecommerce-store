import "./ProductCard.css";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useWishlist } from "../../context/WishlistContext";
import { useNavigate } from "react-router-dom";
function ProductCard({ product }) {
  const { addToCart } = useCart();
  const {
    wishlist,
    toggleWishlist,
  } = useWishlist();

  const isWishlisted =
  wishlist.some(
    (item) =>
      item.id === product.id
  );
  const navigate = useNavigate();
  const handleAddToCart = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      alert("Please Login First");
      navigate("/login");
      return;
    }
    addToCart(product);
  }
  const handleWishlist = () => {
     const isLoggedIn = localStorage.getItem("isLoggedIn");
     if (!isLoggedIn) {
      alert("Please Login First");
      navigate("/login");
      return;
     }
     toggleWishlist(product);
  }

  return (
    <div className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-link"
      >
        <div
          className="wishlist-icon"
          onClick={(e) =>{
          e.preventDefault();
          handleWishlist();
          }}
        >
        {isWishlisted ? (
        <FaHeart />
           ) : (
        <FaRegHeart />
        )}
        </div>
        <img
          src={product.image}
          alt={product.title}
        />

        <span className="category">
          {product.category}
        </span>

        <h3>{product.title}</h3>

        <p className="price">
          ${product.price}
        </p>
        <p className="rating">
          ⭐ {product.rating.rate}
          ({product.rating.count})
        </p>
      </Link>

      <button
        onClick={handleAddToCart}
      >
        <FaShoppingCart />
        Add To Cart
      </button>
    </div>
  );
}

export default ProductCard;