import React from "react";
import {
  FaTachometerAlt,
  FaUsers,
  FaNewspaper,
  FaComments,
  FaSignOutAlt,
  FaTimes,
} from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

export default function Sidebar({ isOpen, toggleSidebar, handleLogout }) {
  
  return (

    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-header">
       <Link to={'/'} style={{textDecoration:"none",color:"#fff"}}><h3>🧭 Filmnews 24</h3></Link> 
        <FaTimes className="close-btn" onClick={toggleSidebar} />
      </div>
     <ul className="sidebar-menu">
      <li>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "list-a active" : "list-a")}
        >
          <FaTachometerAlt className="icon" /> Dashboard
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/news/upload"
          className={({ isActive }) => (isActive ? "list-a active" : "list-a")}
        >
          <FaUsers className="icon" /> News Upload
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/news/articles"
          className={({ isActive }) => (isActive ? "list-a active" : "list-a")}
        >
          <FaNewspaper className="icon" /> News Articles
        </NavLink>
      </li>

      

      <li onClick={handleLogout} className="list-a logout-btn">
        <FaSignOutAlt className="icon" /> Logout
      </li>
    </ul>
    </aside>
  );
}
