import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {

  const nav = useNavigate();

  const logout = () => {

    localStorage.removeItem("user");

    nav("/login");
  };

  return (

    <div className="sidebar">

      <h2>StockX</h2>

      <NavLink to="/dashboard">
        Dashboard
      </NavLink>

      <NavLink to="/portfolio">
        Portfolio
      </NavLink>

      <NavLink to="/transactions">
        Transactions
      </NavLink>

      <NavLink to="/settings">
        Settings
      </NavLink>

      <NavLink to="/add">
        Add Investment
      </NavLink>

      {/* LOGOUT */}

      <button
        className="logout-btn"
        onClick={logout}
      >
        Logout
      </button>

    </div>
  );
}