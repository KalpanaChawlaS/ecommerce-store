import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import "./OrderSuccess.css";

function OrderSuccess() {
  return (
    <div className="success-container">

      <FaCheckCircle className="success-icon" />

      <h1>Order Placed Successfully!</h1>

      <p>
        Thank you for shopping with us.
      </p>

      <div className="success-buttons">

        <Link to="/orders">
          <button className="order-btn">
            View Orders
          </button>
        </Link>

        <Link to="/shop">
          <button className="shop-btn">
            Continue Shopping
          </button>
        </Link>

      </div>

    </div>
  );
}

export default OrderSuccess;