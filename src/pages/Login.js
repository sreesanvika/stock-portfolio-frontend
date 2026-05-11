import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaShieldAlt,
  FaBolt,
  FaUsers,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

import "../pages/login.css";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const nav = useNavigate();

  const login = async () => {

    if (!email || !password) {
      setMessage("Please enter email and password");
      return;
    }

    setLoading(true);
    setMessage("");

    try {

      const res = await fetch("http://localhost:8088/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const msg = await res.text();

      console.log("LOGIN RESPONSE:", msg);

      if (
        msg.trim().toUpperCase() === "SUCCESS"
      ) {

        setMessage("Login Successful ✅");

        localStorage.setItem("user", email);

        setTimeout(() => {
          nav("/dashboard");
        }, 1000);

      } else {

        setMessage("Invalid credentials ❌");
      }

    } catch (err) {

      setMessage("Something went wrong ❌");
    }

    setLoading(false);
  };

  return (

    <div className="login-container">

      {/* LEFT SIDE */}

      <div className="left-panel">

        <div className="brand">
          YourBrand
        </div>

        <div className="left-content">

          <h1>Welcome Back!</h1>

          <p>
            Login to access your account and continue your journey with us.
          </p>

          <div className="feature">

            <div className="icon-circle">
              <FaShieldAlt />
            </div>

            <div>
              <h3>Secure & Safe</h3>
              <p>Your data is protected with security.</p>
            </div>

          </div>

          <div className="feature">

            <div className="icon-circle">
              <FaBolt />
            </div>

            <div>
              <h3>Fast & Reliable</h3>
              <p>Experience lightning-fast performance.</p>
            </div>

          </div>

          <div className="feature">

            <div className="icon-circle">
              <FaUsers />
            </div>

            <div>
              <h3>Built for Everyone</h3>
              <p>Join thousands of trusted users.</p>
            </div>

          </div>

          <div
            className="register-link"
            onClick={() => nav("/register")}
          >
            Don’t have an account? Create Account
          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="right-panel">

        <div className="login-card">

          <div className="user-icon">
            🔐
          </div>

          <h2>Login</h2>

          <p className="subtitle">
            Enter your credentials to access your account
          </p>

          {/* EMAIL */}

          <div className="input-group">

            <label>Email</label>

            <div className="input-field">

              <FaEnvelope className="input-icon" />

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

            </div>

          </div>

          {/* PASSWORD */}

          <div className="input-group">

            <label>Password</label>

            <div className="input-field">

              <FaLock className="input-icon" />

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

            </div>

          </div>

          {/* LOGIN BUTTON */}

          <button
            className="login-btn"
            onClick={login}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* MESSAGE */}

          {message && (
            <p
              className={
                message.toLowerCase().includes("successful")
                  ? "success-msg"
                  : "error-msg"
              }
            >
              {message}
            </p>
          )}

          {/* BOTTOM REGISTER */}

          <div
            className="bottom-register"
            onClick={() => nav("/register")}
          >
            Don’t have an account? Create Account
          </div>

        </div>

      </div>

    </div>
  );
}