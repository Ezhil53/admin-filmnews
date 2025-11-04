import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./AdminDashboard.css";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import BASE_URL from "../Api";

export default function NewsArticlesViewPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [news, setNews] = useState(null);
  const { id } = useParams();

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin/login";
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    const fetchNewsById = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/news/${id}`);
        setNews(res.data);
      } catch (err) {
        console.error("Error fetching news:", err);
      }
    };
    fetchNewsById();
  }, [id]);

  if (!news) {
    return (
      <div className="loading-container d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  return (
    <div className="admin-container bg-light">
      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        handleLogout={handleLogout}
      />

      <main className="main-content">
        <Navbar toggleSidebar={toggleSidebar} handleLogout={handleLogout} />

        {/* 🌈 News Article Section */}
        <div className="container dashboard-main py-2">
          <div className="card border-0 shadow-lg overflow-hidden rounded-4 animate__animated animate__fadeInUp">
            {/* Header Image */}
            {news.newsimage && (
              <div
                className="news-hero position-relative"
                style={{
                  height: "400px",
                  backgroundImage: `url(${news.newsimage.startsWith("http") ? news.newsimage : `${BASE_URL}/${news.newsimage}`})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  borderBottom: "5px solid #0d6efd",
                }}
              >
                <div
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.8))",
                  }}
                ></div>

                <div className="position-absolute bottom-0 start-0 text-white p-4">
                  <span className="badge bg-primary px-3 py-2 mb-2">
                    {news.newstag?.toUpperCase()}
                  </span>
                  <h1 className="fw-bold display-6">{news.title}</h1>
                </div>
              </div>
            )}

            {/* Article Content */}
            <div className="card-body p-5 bg-white">
              <div className="news-meta mb-3">
                <small className="text-muted">
                  🗓️ Published on:{" "}
                  <strong>
                    {new Date(news.createdAt).toLocaleDateString()}
                  </strong>
                </small>
              </div>

              <div
                className="news-content fs-5 lh-lg text-secondary"
                dangerouslySetInnerHTML={{ __html: news.description }}
              ></div>

              <hr className="my-4" />

              {/* Footer with Share or Back */}
              <div className="d-flex justify-content-between align-items-center">
                <button
                  className="btn btn-outline-primary rounded-pill px-4"
                  onClick={() => window.history.back()}
                >
                  ← Back to Articles
                </button>

                {/* <div className="d-flex gap-3">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-secondary btn-sm rounded-circle"
                  >
                    <i className="bi bi-facebook"></i>
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${window.location.href}&text=${news.title}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-secondary btn-sm rounded-circle"
                  >
                    <i className="bi bi-twitter-x"></i>
                  </a>
                  <a
                    href={`https://wa.me/?text=${news.title} - ${window.location.href}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-secondary btn-sm rounded-circle"
                  >
                    <i className="bi bi-whatsapp"></i>
                  </a>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
