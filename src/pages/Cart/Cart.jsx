import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalPrice,
  } = useCart();

  return (
    <>
      <div className="cart-container">

        <h1>Your Cart</h1>

        {cartItems.length === 0 ? (
          <h2>Cart is Empty</h2>
        ) : (
          <>
            {cartItems.map((item) => (
              <div
                className="cart-item"
                key={item.id}
              >
                <img
                  src={item.image}
                  alt=""
                />

                <div>
                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    ${item.price}
                  </p>

                  <div className="qty">
                    <button
                      onClick={() =>
                        decreaseQty(
                          item.id
                        )
                      }
                    >
                      -
                    </button>

                    <span>
                      {
                        item.quantity
                      }
                    </span>

                    <button
                      onClick={() =>
                        increaseQty(
                          item.id
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeFromCart(
                        item.id
                      )
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="total">
              Total: $
              {totalPrice.toFixed(2)}
            </div>
            <div className="cart-summary">
              <h3>Total:$ {totalPrice.toFixed(2)}</h3>
              <Link to="/checkout">
              <button>Proceed to Checkout</button></Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Cart;