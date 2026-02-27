import { Outlet, useNavigate } from "react-router-dom";
import { logoutUser } from "../utils/auth";
import "../App.css";

export default function DashboardLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <div className="topbar">
        <span className="brand">Support Dashboard</span>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <Outlet />
    </div>
  );
}