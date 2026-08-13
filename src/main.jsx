import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { WishlistProvider } from "./context/WishlistContext";
import App from "./App";
import "./App.css";
import { CartProvider } from "./context/CartContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <BrowserRouter>
    <WishlistProvider>
      <CartProvider>
        

        <App />
      </CartProvider>
    </WishlistProvider>
    </BrowserRouter>
  </React.StrictMode>
);