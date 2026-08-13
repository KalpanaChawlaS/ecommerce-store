import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./OrderDetails.css";

function OrderDetails() {
  const { id } = useParams();

  const [order, setOrder] = useState(null);

  const steps = [
    "Processing",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  
  useEffect(() => {
    const currentUser =
      localStorage.getItem("currentUser");

    const orders =
      JSON.parse(
        localStorage.getItem(
          `orders_${currentUser}`
        )
      ) || [];

    const selectedOrder =
      orders.find(
        (item) =>
          String(item.id) === String(id)
      );

    if (selectedOrder) {
      if (
        selectedOrder.tracking ===
        undefined
      ) {
        selectedOrder.tracking = 0;
      }

      if (!selectedOrder.status) {
        selectedOrder.status =
          "Processing";
      }
    }

    setOrder(selectedOrder);
  }, [id]);

  useEffect(() => {
    if (!order) return;

    if (order.tracking >= 3) return;

    const timer = setTimeout(() => {
      const currentUser =
        localStorage.getItem(
          "currentUser"
        );

      const orders =
        JSON.parse(
          localStorage.getItem(
            `orders_${currentUser}`
          )
        ) || [];

      const updatedOrders =
        orders.map((item) => {
          if (item.id === order.id) {
            const nextTracking =
              (item.tracking ?? 0) + 1;

            return {
              ...item,
              tracking:
                nextTracking,
              status:
                steps[nextTracking],
            };
          }

          return item;
        });

      localStorage.setItem(
        `orders_${currentUser}`,
        JSON.stringify(updatedOrders)
      );

      const updatedOrder =
        updatedOrders.find(
          (item) =>
            item.id === order.id
        );

      setOrder(updatedOrder);
    }, 5000);

    return () =>
      clearTimeout(timer);
  }, [order]);

  if (!order) {
    return (
      <div className="loading">
        <h2>Order Not Found</h2>

        <Link to="/orders">
          <button>
            Back To Orders
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="order-details">
      <h1>Order Details</h1>


      <div className="order-info">
        <div className="info-box">
          <h3>Order ID</h3>

          <p>{order.id}</p>
        </div>

        <div className="info-box">
          <h3>Date</h3>

          <p>{order.date}</p>
        </div>

        <div className="info-box status-box">
          <h3>Status</h3>

          <span className="status">
            {order.status}
          </span>
        </div>
      </div>

      <div className="tracking-card">
        <h2>
          Order Tracking
        </h2>

        <div className="tracking-bar">
          {steps.map(
            (
              step,
              index
            ) => (
              <div
                key={index}
                className={`tracking-step ${
                  index <=
                  order.tracking
                    ? "active"
                    : ""
                }`}
              >
                <div className="circle">
                  {index + 1}
                </div>

                <p>{step}</p>
              </div>
            )
          )}
        </div>
      </div>


      <h2 className="section-title">
        Products
      </h2>

      {(order.items || []).map(
        (item) => (
          <div
            className="detail-product"
            key={item.id}
          >
            <img
              src={item.image}
              alt={item.title}
            />

            <div className="product-info">
              <h3>
                {item.title}
              </h3>

              <p>
                <strong>
                  Price :
                </strong>{" "}
                ₹
                {Math.round(
                  item.price *
                    85
                )}
              </p>

              <p>
                <strong>
                  Quantity :
                </strong>{" "}
                {item.quantity}
              </p>
            </div>
          </div>
        )
      )}


      <div className="summary">
        <h2>
          Order Summary
        </h2>

        <h3>
          Total : ₹
          {Math.round(
            order.total * 85
          )}
        </h3>
      </div>


      <div className="shipping">
        <h2>
          Shipping Address
        </h2>

        <p>
          {localStorage.getItem(
            "address"
          ) ||
            "No Address Added"}
        </p>
      </div>


      <div className="payment">
        <h2>
          Payment Method
        </h2>

        <p>
          Cash On Delivery
        </p>
      </div>

      <Link to="/orders">
        <button className="back-btn">
          Back To Orders
        </button>
      </Link>
    </div>
  );
}

export default OrderDetails;