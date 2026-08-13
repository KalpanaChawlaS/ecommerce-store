import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    const foundUser = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    if (foundUser) {
      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      localStorage.setItem(
        "currentUser",
        foundUser.email
      );

      localStorage.setItem(
        "name",
        foundUser.name
      );

      localStorage.setItem(
        "phone",
        foundUser.phone || ""
      );

      localStorage.setItem(
        "address",
        foundUser.address || ""
      );

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(foundUser)
      );

      alert("Login Successful ✅");

      navigate("/");
    } else {
      alert(
        "Invalid Email or Password ❌"
      );
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-left">
        <h1>Fashionbay</h1>

        <p>
          Discover the latest trends and
          shop your favorite products.
        </p>

        <img
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80"
          alt="shopping"
        />
      </div>

      <div className="auth-right">

        <div className="auth-box">

          <h2>
            Welcome Back 👋
          </h2>

          <form
            onSubmit={handleLogin}
          >

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              required
            />

            <button type="submit">
              Login
            </button>

          </form>

          <button className="google-btn">
            Continue with Google
          </button>

          <p>
            Don't have an account?
            <Link to="/signup">
              Signup
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;