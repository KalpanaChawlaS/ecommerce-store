import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { toast } from "react-toastify";
import "./Payment.css";

function Payment() {
  const navigate = useNavigate();

  const {
    cartItems,
    totalPrice,
    clearCart,
  } = useCart();

  const [method, setMethod] =
    useState("Cash On Delivery");

  const placeOrder = () => {
    const currentUser =
      localStorage.getItem("currentUser");

    const orders =
      JSON.parse(
        localStorage.getItem(
          `orders_${currentUser}`
        )
      ) || [];

    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      status: "Processing",
      tracking: 0,
      payment: method,
      items: cartItems,
      total: totalPrice,
    };

    orders.push(newOrder);

    localStorage.setItem(
      `orders_${currentUser}`,
      JSON.stringify(orders)
    );

    clearCart();

    toast.success(
      "Payment Successful"
    );

    navigate("/order-success");
  };

  return (
    <div className="payment-page">

      <div className="payment-card">

        <h1>Payment</h1>

        <h2>
          Total :
          ₹
          {Math.round(totalPrice * 85)}
        </h2>

        <div className="payment-method">

          <label>

            <input
              type="radio"
              value="Cash On Delivery"
              checked={
                method ===
                "Cash On Delivery"
              }
              onChange={(e) =>
                setMethod(
                  e.target.value
                )
              }
            />

            Cash On Delivery

          </label>

          <label>

            <input
              type="radio"
              value="UPI"
              checked={
                method === "UPI"
              }
              onChange={(e) =>
                setMethod(
                  e.target.value
                )
              }
            />

            UPI

          </label>

          <label>

            <input
              type="radio"
              value="Credit Card"
              checked={
                method ===
                "Credit Card"
              }
              onChange={(e) =>
                setMethod(
                  e.target.value
                )
              }
            />

            Credit Card

          </label>

          <label>

            <input
              type="radio"
              value="Net Banking"
              checked={
                method ===
                "Net Banking"
              }
              onChange={(e) =>
                setMethod(
                  e.target.value
                )
              }
            />

            Net Banking

          </label>

        </div>

        <button
          onClick={placeOrder}
        >
          Pay Now
        </button>

      </div>

    </div>
  );
}

export default Payment;