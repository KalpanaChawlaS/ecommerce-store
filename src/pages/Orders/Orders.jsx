import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");

    const savedOrders =
      JSON.parse(
        localStorage.getItem(`orders_${currentUser}`)
      ) || [];

    setOrders(savedOrders);
  }, []);

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No Orders Yet</h2>

          <p>You haven't placed any orders yet.</p>

          <Link to="/shop">
            <button>Start Shopping</button>
          </Link>
        </div>
      ) : (
        orders.map((order) => (
          <div
            className="order-card"
            key={order.id}
          >

            <div className="order-header">
              <div className="header-item">
                <h3>Order ID</h3>
                <p>{order.id}</p>
              </div>

              <div className="header-item">
                <h3>Date</h3>
                <p>{order.date}</p>
              </div>

              <div className="header-item status-box">
                <h3>Status</h3>

                <span
                  className={(order.status || "Processing").toLowerCase()}
                >
                  {order.status || "Processing"}
                </span>
              </div>
            </div>

            {(order.items ?? []).map((item) => (
              <div
                className="order-product"
                key={item.id}
              >
                <img
                  src={item.image}
                  alt={item.title}
                />

                <div className="product-details">
                  <h4>{item.title}</h4>

                  <p>
                    Price :
                    ₹{Math.round(item.price * 85)}
                  </p>

                  <p>
                    Quantity : {item.quantity}
                  </p>
                </div>
              </div>
            ))}

            <div className="order-footer">
              <h3>
                Total :
                ₹{Math.round((order.total || 0) * 85)}
              </h3>

              <div className="order-buttons">
                <Link
                  to={`/order-details/${order.id}`}
                >
                  <button className="details-btn">
                    View Details
                  </button>
                </Link>

                <Link to="/shop">
                  <button>
                    Buy Again
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;