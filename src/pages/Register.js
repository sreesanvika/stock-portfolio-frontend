import "../pages/register.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaShieldAlt,
  FaBolt,
  FaUsers,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

export default function Register() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const nav = useNavigate();

  const register = async () => {

    if (!email || !password) {
      setMessage("Please fill all fields");
      return;
    }

    try {

      const res = await fetch("http://localhost:8088/user/register", {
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

      setMessage(msg);

      // ✅ Register success redirect
      if (msg === "Registered Successfully") {

        setTimeout(() => {
          nav("/login");
        }, 1500);
      }

      // ✅ Already user exists redirect
      else if (
        msg.toLowerCase().includes("already") ||
        msg.toLowerCase().includes("exists") ||
        msg.toLowerCase().includes("user")
      ) {

        setTimeout(() => {
          nav("/login");
        }, 1500);
      }

    } catch (err) {
      setMessage("Something went wrong ❌");
    }
  };

  return (

    <div className="register-container">

      {/* LEFT SIDE */}

      <div className="left-panel">

        <div className="brand">
          YourBrand
        </div>

        <div className="left-content">

          <h1>Create Your Account</h1>

          <p>
            Join us today and get started with an amazing experience.
          </p>

          <div className="feature">

            <div className="icon-circle">
              <FaShieldAlt />
            </div>

            <div>
              <h3>Secure & Trusted</h3>
              <p>Your data is safe with us.</p>
            </div>

          </div>

          <div className="feature">

            <div className="icon-circle">
              <FaBolt />
            </div>

            <div>
              <h3>Fast & Easy</h3>
              <p>Create your account in minutes.</p>
            </div>

          </div>

          <div className="feature">

            <div className="icon-circle">
              <FaUsers />
            </div>

            <div>
              <h3>Join Our Community</h3>
              <p>Connect and grow with others.</p>
            </div>

          </div>

          {/* ✅ FULL TEXT CLICKABLE */}

          <div
            className="login-link"
            onClick={() => nav("/login")}
          >
            Already have an account? Login
          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="right-panel">

        <div className="register-card">

          <div className="user-icon">
            👤
          </div>

          <h2>Create Account</h2>

          <p className="subtitle">
            Fill in the details below to register
          </p>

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

          <button className="register-btn" onClick={register}>
            Register
          </button>

          {message && (
            <p
              className={
                message.toLowerCase().includes("success")
                  ? "success-msg"
                  : "error-msg"
              }
            >
              {message}
            </p>
          )}

          <div className="divider">
            <span>OR</span>
          </div>

          <button className="google-btn">
            Register with Google
          </button>

          {/* ✅ BOTTOM LOGIN */}

          <div
            className="bottom-login"
            onClick={() => nav("/login")}
          >
            Already have an account? Login
          </div>

        </div>

      </div>

    </div>
  );
}