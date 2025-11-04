import React, { useState, useContext, useEffect } from "react";
import { Spinner, Table, Form } from "react-bootstrap";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { newsCreate } from "../contextapi/NewsContext";
import "./AdminDashboard.css";
import { useNavigate } from "react-router-dom";

export default function NewsArticles() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { newsData, fetchData, loading, deleteNews } = useContext(newsCreate);

  // 🔍 Search & Pagination States
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin/login";
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // 🔍 Filtered Data based on search
  const filteredData = newsData.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.newstag.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 📄 Pagination Logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };
const navigate = useNavigate()
   const newsEdit = (id) => {
    if (!window.confirm("Are you sure you want to edit this product?")) return;
    navigate(`/news/upload/${id}`);
  };
const ViewArtcles = (id) => {
  //  if (!window.confirm("Are you sure you want to edit this product?")) return;
    navigate(`/news/article/${id}`);
}
  return (
    <div className="admin-container bg-light min-vh-100">
      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        handleLogout={handleLogout}
      />
      <main className="main-content">
        <Navbar toggleSidebar={toggleSidebar} handleLogout={handleLogout} />

        <div className="container dashboard-main">
          <div
            className="card border-0 shadow-lg rounded-4 overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #f9f9ff 100%)",
            }}
          >
            <div
              className="card-header text-white py-3 fw-bold fs-5 d-flex justify-content-between align-items-center"
              style={{
                background: "linear-gradient(90deg, #007bff, #6610f2)",
              }}
            >
              🗞️ News Articles
              <Form.Control
                type="text"
                placeholder="Search by title or tag..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                style={{
                  width: "250px",
                  borderRadius: "10px",
                  border: "none",
                }}
              />
            </div>

            <div>
              {loading ? (
                <div className="text-center py-5">
                  <Spinner animation="border" variant="primary" />
                  <p className="mt-2 text-secondary fw-semibold">
                    Loading articles...
                  </p>
                </div>
              ) : currentItems.length === 0 ? (
                <div className="text-center py-5 text-muted fw-semibold">
                  No matching news found 📰
                </div>
              ) : (
                <div className="table-responsive">
                  <Table bordered hover responsive className="align-middle text-center shadow-sm">
                    <thead className="table-primary">
                      <tr>
                        <th>#</th>
                        <th>Image</th>
                        <th>Tag</th>
                        <th>Title</th>
                        <th>Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentItems.map((item, index) => (
                        <tr key={item._id}>
                          <td>{startIndex + index + 1}</td>
                          <td>
                            <img
                              src={item.newsimage}
                              alt="News"
                              className="rounded"
                              style={{
                                width: "70px",
                                height: "50px",
                                objectFit: "cover",
                              }}
                            />
                          </td>
                          <td>
                            <span className="badge bg-info text-dark">
                              {item.newstag}
                            </span>
                          </td>
                          <td className="fw-semibold text-start text-center">{item.title}</td>
                          
                          <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                          <td>
                            <button className="btn btn-sm btn-outline-success me-2" onClick={() => ViewArtcles(item._id)}>
                              <i className="bi bi-trash3"></i> View
                            </button>
                            <button className="btn btn-sm btn-outline-primary me-2"                    
                                  onClick={() => newsEdit(item._id)}
                                 >
                              <i className="bi bi-pencil-square"></i> Edit
                            </button>
                            <button className="btn btn-sm btn-outline-danger" onClick={() => deleteNews(item._id)}>
                              <i className="bi bi-trash3"></i> Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              )}

              {/* 📄 Pagination */}
              {totalPages > 1 && (
                <nav>
                  <ul className="pagination justify-content-center mt-4">
                    <li className={`page-item ${currentPage === 1 && "disabled"}`}>
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(currentPage - 1)}
                      >
                        Prev
                      </button>
                    </li>

                    {Array.from({ length: totalPages }, (_, i) => (
                      <li
                        key={i}
                        className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                      >
                        <button
                          className="page-link"
                          onClick={() => handlePageChange(i + 1)}
                        >
                          {i + 1}
                        </button>
                      </li>
                    ))}

                    <li
                      className={`page-item ${
                        currentPage === totalPages && "disabled"
                      }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(currentPage + 1)}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </div>
        
      </main>
    </div>
  );
}
