import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    const userExists = users.find(
      (user) => user.email === email
    );

    if (userExists) {
      alert(
        "User already exists with this email!"
      );
      return;
    }

    const newUser = {
      id: Date.now(),
      name: name,
      email: email,
      password: password,
      phone: "",
      address: "",
    };

    users.push(newUser);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    alert(
      "Account Created Successfully ✅"
    );

    navigate("/login");
  };

  return (
    <div className="auth-container">

      <div className="auth-left">

        <h1>Fashionbay</h1>

        <p>
          Create your account and
          start shopping today.
        </p>

        <img
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80"
          alt="shopping"
        />

      </div>

      <div className="auth-right">

        <div className="auth-box">

          <h2>
            Create Account 🚀
          </h2>

          <form onSubmit={handleSignup}>

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

            <button type="submit">
              Sign Up
            </button>

          </form>

          <button className="google-btn">
            Continue with Google
          </button>

          <p>
            Already have an account?
            <Link to="/login">
              Login
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Signup;