import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";
import axios from "axios";
import BASE_URL from "../Api";

// Components
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardOverview from "../components/DashboardOverview";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, news: 0, comments: 0 });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate()
  const handleLogout = () => {
    localStorage.removeItem("token");
    // window.location.href = "/admin/login";
    navigate("/admin/login")
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/dashboard/stats`);
        setStats(res.data);
      } catch (err) {
        console.error("Error fetching stats:", err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="admin-container">
      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        handleLogout={handleLogout}
      />
      <main className="main-content">
        <Navbar toggleSidebar={toggleSidebar} handleLogout={handleLogout} />
        <DashboardOverview stats={stats} />
      </main>
    </div>
  );
}
