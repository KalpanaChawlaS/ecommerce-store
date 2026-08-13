import ProductCard from "../../components/ProductCard/ProductCard";
import { useWishlist } from "../../context/WishlistContext";

function Wishlist() {
  const { wishlist } =
    useWishlist();

  return (
    <>
      

      <div className="products-grid">
        {wishlist.length > 0 ? (
          wishlist.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))
        ) : (
          <h2
            style={{
              textAlign: "center",
              marginTop: "50px",
            }}
          >
            Your Wishlist is Empty ❤️
          </h2>
        )}
      </div>
    </>
  );
}

export default Wishlist;