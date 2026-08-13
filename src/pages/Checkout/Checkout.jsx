import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { toast } from "react-toastify";

import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const {
    cartItems,
    totalPrice,
    clearCart,
  } = useCart();

  const currentUser =
    localStorage.getItem("currentUser");

  const [formData, setFormData] =
    useState({
      name:
        localStorage.getItem("name") ||
        "",
      phone:
        localStorage.getItem("phone") ||
        "",
      address:
        localStorage.getItem(
          "address"
        ) || "",
      payment: "Cash on Delivery",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const placeOrder = () => {
    if (
      !formData.name ||
      !formData.phone ||
      !formData.address
    ) {
      toast.error(
        "Please fill all details"
      );
      return;
    }

    const orders =
      JSON.parse(
        localStorage.getItem(
          `orders_${currentUser}`
        )
      ) || [];

    const newOrder = {
      id: Date.now(),
      date:
        new Date().toLocaleDateString(),
      status: "Processing",
      items: cartItems,
      tracking: 0, 
      total: totalPrice,
      shipping: formData,
    };

    orders.push(newOrder);

    localStorage.setItem(
      `orders_${currentUser}`,
      JSON.stringify(orders)
    );

    clearCart();

    toast.success(
      "Order Placed Successfully"
    );

    navigate("/payment");
  };

  return (
    <div className="checkout-page">

      <h1>Checkout</h1>

      <div className="checkout-container">

        <div className="checkout-form">

          <h2>
            Shipping Address
          </h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Delivery Address"
            value={formData.address}
            onChange={handleChange}
          />

          <select
            name="payment"
            value={formData.payment}
            onChange={handleChange}
          >
            <option>
              Cash on Delivery
            </option>

            <option>
              UPI
            </option>

            <option>
              Credit Card
            </option>

            <option>
              Debit Card
            </option>
          </select>

        </div>

        <div className="order-summary">

          <h2>
            Order Summary
          </h2>

          {cartItems.map((item) => (

            <div
              className="summary-item"
              key={item.id}
            >

              <img
                src={item.image}
                alt={item.title}
              />

              <div>

                <h4>
                  {item.title}
                </h4>

                <p>
                  Qty :
                  {item.quantity}
                </p>

                <p>
                  ₹
                  {Math.round(
                    item.price * 85
                  )}
                </p>

              </div>

            </div>

          ))}

          <hr />

          <h3>
            Total :
            ₹
            {Math.round(
              totalPrice * 85
            )}
          </h3>

          <button
            className="place-order-btn"
            onClick={placeOrder}
          >
            Place Order
          </button>

        </div>

      </div>

    </div>
  );
}

export default Checkout;