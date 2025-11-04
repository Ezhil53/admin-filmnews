import React from "react";
import { FaBars, FaSignOutAlt } from "react-icons/fa";

export default function Navbar({ toggleSidebar, handleLogout }) {
  return (
    <nav className="navbar" style={{ padding: "0px 10px" }}>
      <div className="nav-left">
        <FaBars className="menu-icon" onClick={toggleSidebar} />
        <h4 className="fw-bold m-0 welcome-admin">Welcome, Admin 👋</h4>
      </div>
      <button className="logout-btn" onClick={handleLogout}>
        <FaSignOutAlt /> Logout
      </button>
    </nav>
  );
}
