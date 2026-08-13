import { createContext,useContext,useEffect,useState } from "react";
import { toast } from "react-toastify";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const currentUser =
    localStorage.getItem("currentUser");

  const [wishlist, setWishlist] =
    useState([]);

  useEffect(() => {
    if (currentUser) {
      const savedWishlist =
        JSON.parse(
          localStorage.getItem(
            `wishlist_${currentUser}`
          )
        ) || [];

      setWishlist(savedWishlist);
    } else {
      setWishlist([]);
    }
  }, [currentUser]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(
        `wishlist_${currentUser}`,
        JSON.stringify(wishlist)
      );
    }
  }, [wishlist, currentUser]);

  const addToWishlist = (product) => {
    const exists = wishlist.find(
      (item) => item.id === product.id
    );

    if (exists) {
      toast.info("Already in Wishlist");
      return;
    }

    setWishlist([...wishlist, product]);
    toast.success("Added to Wishlist");
  };

  const removeFromWishlist = (id) => {
    setWishlist(
      wishlist.filter(
        (item) => item.id !== id
      )
    );
    toast.success("Removed from Wishlist");
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () =>
  useContext(WishlistContext);