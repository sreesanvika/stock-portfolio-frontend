import { Outlet, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import "./App.css";   // 🔥 IMPORTANT

export default function MainLayout() {
  const user = localStorage.getItem("user");

  if (!user) return <Navigate to="/login" />;

  return (
    <div className="app-container">
      <Sidebar />
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
}