import { createContext,useContext,useEffect,useState } from "react";
import { toast } from "react-toastify";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [currentUser, setCurrentUser] =
    useState(localStorage.getItem("currentUser"));

  const [cartItems, setCartItems] =
    useState([]);

  useEffect(() => {
    const user =
      localStorage.getItem("currentUser");

    setCurrentUser(user);

    if (user) {
      const savedCart =
        JSON.parse(
          localStorage.getItem(
            `cart_${user}`
          )
        ) || [];

      setCartItems(savedCart);
    } else {
      setCartItems([]);
    }
  }, []);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(
        `cart_${currentUser}`,
        JSON.stringify(cartItems)
      );
    }
  }, [cartItems, currentUser]);

  const addToCart = (product) => {
    const existingItem =
      cartItems.find(
        (item) => item.id === product.id
      );

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity +
                  (product.quantity || 1),
              }
            : item
        )
      );
    } else {
      setCartItems([
        ...cartItems,
        {
          ...product,
          quantity:
            product.quantity || 1,
        },
      ]);
    }

    toast.success("Added to Cart");
  };

  const removeFromCart = (id) => {
    setCartItems(
      cartItems.filter(
        (item) => item.id !== id
      )
    );

    toast.error("Removed from Cart");
  };

  const increaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity > 1
                  ? item.quantity - 1
                  : 1,
            }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);

    if (currentUser) {
      localStorage.removeItem(
        `cart_${currentUser}`
      );
    }
  };

  const totalItems =
    cartItems.reduce(
      (total, item) =>
        total + item.quantity,
      0
    );

  const totalPrice =
    cartItems.reduce(
      (total, item) =>
        total +
        item.price * item.quantity,
      0
    );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () =>
  useContext(CartContext);

export default CartContext;