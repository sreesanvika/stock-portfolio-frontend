import "../pages/getstarted.css";
import { useNavigate } from "react-router-dom";

export default function GetStarted() {
  const nav = useNavigate();

  return (
    <div className="get-container">

      {/* 🔝 Navbar */}
      <nav className="navbar">
        <h2 className="logo">StockX</h2>
        <div className="nav-links">
          <span onClick={() => nav("/")}>Home</span>
          <span onClick={() => nav("/login")}>Login</span>
        </div>
      </nav>

      {/* 🎯 Hero Section */}
      <div className="hero">

        {/* LEFT */}
        <div className="left">
          <h1>Invest Smart.<br />Grow Fast.</h1>

          <p>
            Track stocks, analyze trends and build your financial future
            with confidence using StockX.
          </p>

          <div className="buttons">
            <button className="primary-btn" onClick={() => nav("/register")}>
              Get Started →
            </button>

            <button className="secondary-btn" onClick={() => nav("/login")}>
              Login
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="right">
          <img
            src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3"
            alt="Stock Market"
          />
        </div>

      </div>

    </div>
  );
}