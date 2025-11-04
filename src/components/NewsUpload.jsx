import React, { useContext, useState, useRef, useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { newsCreate } from "../contextapi/NewsContext";
import { Spinner } from "react-bootstrap";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import JoditEditor from "jodit-react";
import axios from "axios";
import BASE_URL from "../Api";
import "./AdminDashboard.css";
import { toast } from "react-toastify";

export default function NewsUpload() {
  const { addBlog, updatedNews } = useContext(newsCreate);
  const [formData, setFormData] = useState({
    newstag: "",
    title: "",
    description: "",
    newsimage: null,
  });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();
  const editor = useRef(null);
  const fileInputRef = useRef(null);

  // Load news details when editing
  useEffect(() => {
    const fetchNewsById = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/news/${id}`);
        const data = res.data;
        setFormData({
          newstag: data.newstag,
          title: data.title,
          description: data.description,
          newsimage: null,
        });
        setPreview(`${data.newsimage}`);
        setIsEditing(true);
      } catch (err) {
        console.error("Fetch news by ID failed", err);
      }
    };

    if (id) {
      fetchNewsById();
    } else {
      setIsEditing(false);
      setFormData({ newstag: "", title: "", description: "", newsimage: null });
      setPreview(null);
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "newsimage") {
      const file = files[0];
      setFormData({ ...formData, newsimage: file });
      setPreview(URL.createObjectURL(file));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleEditorChange = (newContent) => {
    setFormData((prev) => ({ ...prev, description: newContent }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    // Build FormData for file uploads
    const data = new FormData();
    data.append("newstag", formData.newstag);
    data.append("title", formData.title);
    data.append("description", formData.description);
    if (formData.newsimage) data.append("newsimage", formData.newsimage);

    if (isEditing && id) {
      // ✅ update existing news
      await updatedNews(id, data);
      toast.success("News updated successfully", {
        position: "top-right",
        autoClose: 2500,
        theme: "colored",
      });
    } else {
      // ✅ create new news
      await addBlog(data);
      toast.success("News created successfully", {
        position: "top-right",
        autoClose: 2500,
        theme: "colored",
      });
    }

    // Reset form
    setFormData({
      newstag: "",
      title: "",
      description: "",
      newsimage: null,
    });
    setPreview(null);
    navigate("/news/articles");
  } catch (error) {
    console.error("Error during submit:", error);
    toast.error("Something went wrong!", {
      position: "top-right",
      autoClose: 3000,
      theme: "colored",
    });
  } finally {
    setLoading(false);
  }
};


  const config = useMemo(
    () => ({
      readonly: false,
      placeholder: "Start typing here...",
      height: 400,
    }),
    []
  );

  // Sidebar toggle
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin/login";
  };

  return (
    <div className="admin-container  bg-light min-vh-100">
      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        handleLogout={handleLogout}
      />
      <main className="main-content">
        <Navbar toggleSidebar={toggleSidebar} handleLogout={handleLogout} />
        <div className="container dashboard-main mb-5">
          <div
            className="card border-0 shadow-lg rounded-4 overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #f9f9ff 100%)",
            }}
          >
            <div
              className="card-header text-center text-white py-3 fw-bold fs-5"
              style={{
                background: "linear-gradient(90deg, #007bff, #6610f2)",
              }}
            >
              {isEditing ? "✏️ Edit News" : "📰 Create & Upload News"}
            </div>

            <div className="card-body p-4">
              <form
                onSubmit={handleSubmit}
                encType="multipart/form-data"
                className="animate__animated animate__fadeIn"
              >
                {/* News Tag */}
                <div className="mb-3">
                  <label className="form-label fw-semibold text-secondary">
                    News Tag
                  </label>
                  <input
                    type="text"
                    name="newstag"
                    value={formData.newstag}
                    onChange={handleChange}
                    className="form-control rounded-3"
                    placeholder="e.g. Sports / Bollywood / Tech"
                    required
                  />
                </div>

                {/* Title */}
                <div className="mb-3">
                  <label className="form-label fw-semibold text-secondary">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="form-control rounded-3"
                    placeholder="Enter news title"
                    required
                  />
                </div>

                {/* Image Upload with Preview */}
                <div className="mb-4 text-center">
                  <div
                    className="border border-2 border-dashed rounded-4 p-4 bg-white shadow-sm position-relative"
                    style={{ cursor: "pointer", transition: "0.3s" }}
                    onClick={handleImageClick}
                  >
                    {preview ? (
                      <img
                        src={preview}
                        alt="Preview"
                        className="img-fluid rounded-3"
                        style={{ maxHeight: "250px" }}
                      />
                    ) : (
                      <div className="text-muted">
                        <i
                          className="bi bi-cloud-arrow-up fs-1 text-primary mb-2"
                          style={{ display: "block" }}
                        ></i>
                        <p className="m-0 fw-semibold">Click to upload image</p>
                        <small className="text-secondary">
                          PNG, JPG, JPEG (Max 5MB)
                        </small>
                      </div>
                    )}
                    <input
                      type="file"
                      name="newsimage"
                      accept="image/*"
                      ref={fileInputRef}
                      onChange={handleChange}
                      style={{ display: "none" }}
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="col-12">
                  <label className="form-label fw-semibold">
                    News Description
                  </label>
                  <JoditEditor
                    ref={editor}
                    config={config}
                    value={formData.description}
                    onBlur={handleEditorChange}
                  />
                </div>

                {/* Submit Button */}
                <div className="d-grid mt-4">
                  <button
                    type="submit"
                    className="btn btn-gradient fw-semibold py-3 rounded-3 text-white shadow-sm"
                    disabled={loading}
                    style={{
                      background: loading
                        ? "linear-gradient(90deg, #6c757d, #adb5bd)"
                        : "linear-gradient(90deg, #6610f2, #007bff)",
                      transition: "0.3s",
                    }}
                  >
                    {loading ? (
                      <>
                        <Spinner animation="border" size="sm" className="me-2" />
                        {isEditing ? "Updating..." : "Uploading News..."}
                      </>
                    ) : (
                      isEditing ? "✏️ Update News" : "📤 Publish News"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
