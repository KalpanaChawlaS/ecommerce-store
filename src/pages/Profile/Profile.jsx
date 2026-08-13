import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaUser,FaEnvelope,FaPhone,FaMapMarkerAlt,FaShoppingBag,FaHeart,FaShoppingCart,FaSignOutAlt,FaEdit } from "react-icons/fa";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { toast } from "react-toastify";
import "./Profile.css";

function MyProfile() {
  const navigate = useNavigate();

  const { cartItems } = useCart();
  const { wishlist } = useWishlist();

  const currentName =
    localStorage.getItem("name") || "Guest User";

  const currentEmail =
    localStorage.getItem("currentUser") || "";

  const orders =
    JSON.parse(
      localStorage.getItem(
        `orders_${currentEmail}`
      )
    ) || [];

  const [isEditing, setIsEditing] =
    useState(false);

  const [profile, setProfile] =
    useState({
      name: currentName,
      email: currentEmail,
      phone:
        localStorage.getItem("phone") || "",
      address:
        localStorage.getItem("address") ||
        "",
    });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    localStorage.setItem(
      "name",
      profile.name
    );

    localStorage.setItem(
      "currentUser",
      profile.email
    );

    localStorage.setItem(
      "phone",
      profile.phone
    );

    localStorage.setItem(
      "address",
      profile.address
    );

    toast.success(
      "Profile Updated Successfully"
    );

    setIsEditing(false);
  };

  const handleLogout = () => {
    localStorage.removeItem(
      "currentUser"
    );

    toast.success("Logged Out");

    navigate("/login");
  };

  return (
    <div className="profile-page">

      <div className="profile-header">

        <div className="profile-image">
          <FaUser />
        </div>

        <h2>{profile.name}</h2>

        <p className="profile-email">
          {profile.email}
        </p>

        <button
          className="edit-btn"
          onClick={() =>
            setIsEditing(true)
          }
        >
          <FaEdit />
          Edit Profile
        </button>

      </div>

      <div className="profile-card">

        <h3>Personal Information</h3>

        <div className="profile-info">

          <p>
            <FaEnvelope />
            <span>Email :</span>
            {profile.email}
          </p>

          <p>
            <FaPhone />
            <span>Phone :</span>
            {profile.phone ||
              "Not Added"}
          </p>

          <p>
            <FaMapMarkerAlt />
            <span>Address :</span>
            {profile.address ||
              "Not Added"}
          </p>

        </div>

      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <FaShoppingBag />
          <h2>{orders.length}</h2>
          <p>Orders</p>
        </div>

        <div className="stat-card">
          <FaHeart />
          <h2>{wishlist.length}</h2>
          <p>Wishlist</p>
        </div>

        <div className="stat-card">
          <FaShoppingCart />
          <h2>{cartItems.length}</h2>
          <p>Cart Items</p>
        </div>

      </div>

      <div className="profile-card">
        <h3>Recent Orders</h3>
        {orders.length === 0 ? (
          <p>No Orders Yet</p>
        ) : (

          orders
            .slice(-3)
            .reverse()
            .map((order) => (

              <div
                className="order-item"
                key={order.id}
              >

                <div className="order-left">
                  <h4>Order #{order.id}</h4>
                  <p>{order.date}</p>
                </div>

                <div className="order-right">
                <span
                  className={
                    `status ${order.status.toLowerCase()}`}
                >
                  {order.status}
                </span>
                </div>

              </div>

            ))

        )}

      </div>

      <div className="profile-links">

        <Link to="/orders">
          My Orders
        </Link>

        <Link to="/cart">
          View Cart
        </Link>

        <Link to="/wishlist">
          Wishlist
        </Link>

        <Link to="/shop">
          Continue Shopping
        </Link>

      </div>

      <button
        className="logout-btn"
        onClick={handleLogout}
      >
        <FaSignOutAlt />
        Logout
      </button>

      {isEditing && (

        <div className="modal">

          <div className="modal-content">

            <h2>Edit Profile</h2>

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={profile.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={profile.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={profile.phone}
              onChange={handleChange}
            />

            <input
              type="text"
              name="address"
              placeholder="Address"
              value={profile.address}
              onChange={handleChange}
            />

            <div className="modal-buttons">

              <button
                onClick={handleSave}
              >
                Save
              </button>

              <button
                onClick={() =>
                  setIsEditing(false)
                }
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default MyProfile;