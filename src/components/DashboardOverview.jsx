import React from "react";
import { FaUsers, FaNewspaper, FaComments } from "react-icons/fa";

export default function DashboardOverview({ stats }) {
  return (
    <div className="dashboard-content">
      <h2 className="page-title mb-4">📊 Admin Overview</h2>

      <div className="stats-grid">
        <div className="stat-card gradient-blue">
          <FaUsers className="stat-icon" />
          <div>
            <h4>{stats.users}</h4>
            <p>Admin</p>
          </div>
        </div>

        <div className="stat-card gradient-purple">
          <FaNewspaper className="stat-icon" />
          <div>
            <h4>{stats.news}</h4>
            <p>News Articles</p>
          </div>
        </div>

        {/* <div className="stat-card gradient-orange">
          <FaComments className="stat-icon" />
          <div>
            <h4>{stats.comments}</h4>
            <p>Comments</p>
          </div>
        </div> */}
      </div>

      <div className="welcome-box mt-5">
        <h3>🚀 Quick Overview</h3>
        <p>
          Here you can manage your entire system — monitor users, review news
          uploads, and track user engagement. Keep your platform performing at
          its best!
        </p>
      </div>
    </div>
  );
}
