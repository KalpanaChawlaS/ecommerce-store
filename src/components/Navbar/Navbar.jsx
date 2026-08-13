import { Link, useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
import { FaBars,FaTimes,FaHeart,FaShoppingCart } from "react-icons/fa";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const { totalItems } = useCart();
  const { wishlist } = useWishlist();

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [showDropdown, setShowDropdown] =
    useState(false);

  const [name,setName] = useState(
    localStorage.getItem("name") || "User"
  );
  useEffect(() => {
    const updateName = () => {
      setName(localStorage.getItem("name") || "User");
    };
    window.addEventListener("storage",updateName);
    updateName();
    return () => 
      window.removeEventListener("storage",updateName);
  }, []);

  const email =
    localStorage.getItem(
      "currentUser"
    ) || "";

  const firstLetter =
    name.charAt(0).toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem(
      "currentUser"
    );

    localStorage.removeItem("name");

    navigate("/login");
  };

  return (
    <nav className="navbar">

      {/* Logo */}

      <div className="logo">
        <Link to="/">
          <h2>Fashionbay</h2>
        </Link>
      </div>

      <div
        className="menu-icon"
        onClick={() =>
          setMenuOpen(!menuOpen)
        }
      >
        {menuOpen ? (
          <FaTimes />
        ) : (
          <FaBars />
        )}
      </div>

      <ul
        className={
          menuOpen
            ? "nav-menu active"
            : "nav-menu"
        }
      >
        <li>
          <Link
            to="/"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/shop"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Shop
          </Link>
        </li>

        <li>
          <Link
            to="/about"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            About
          </Link>
        </li>

        <li>
          <Link
            to="/contact"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Contact
          </Link>
        </li>

        <li className="mobile-item">
          <Link to="/wishlist">
            Wishlist ({wishlist.length})
          </Link>
        </li>

        <li className="mobile-item">
          <Link to="/cart">
            Cart ({totalItems})
          </Link>
        </li>

        <li
          className="mobile-item logout-mobile"
          onClick={handleLogout}
        >
          Logout
        </li>
      </ul>

      <div className="nav-right">

        <Link
          to="/wishlist"
          className="wishlist"
        >
          <FaHeart />
          <span>
            {wishlist.length}
          </span>
        </Link>

        <Link
          to="/cart"
          className="cart"
        >
          <FaShoppingCart />
          <span>
            {totalItems}
          </span>
        </Link>

        <div className="profile-container">

          <div
            className="profile-wrapper"
            onClick={() =>
              setShowDropdown(
                !showDropdown
              )
            }
          >
            <div className="profile">
              {firstLetter}
            </div>

            <span className="user-name">
              {name}
            </span>
          </div>

          {showDropdown && (

            <div className="dropdown">

              <p>{name}</p>

              <small>
                {email}
              </small>

              <Link to="/profile">
                <button>
                  My Profile
                </button>
              </Link>

              <Link to="/orders">
                <button>
                  My Orders
                </button>
              </Link>

              <button
                onClick={handleLogout}
              >
                Logout
              </button>

            </div>

          )}

        </div>

      </div>

    </nav>
  );
}

export default Navbar;