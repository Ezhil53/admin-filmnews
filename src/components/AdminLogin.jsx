import React, { useState } from "react";
import axios from "axios";
import "./Style.css";
import BASE_URL from "../Api";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaUserShield } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(`${BASE_URL}/api/admin/login`, {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      toast.success("🎉 Login Successful! Welcome back, Admin 👑", {
        position: "top-right",
        autoClose: 2500,
        theme: "colored",
      });
navigate("/")
    //   setTimeout(() => navigate("/"), 2500);
    } catch (err) {
      toast.error(err.response?.data?.error || "❌ Invalid credentials!", {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="background-animations">
        <div className="circle circle1"></div>
        <div className="circle circle2"></div>
        <div className="circle circle3"></div>
      </div>

      <div className="login-box glass-effect">
        <div className="login-header text-center">
          <div className="icon-wrapper">
            <FaUserShield size={50} color="#fff" />
          </div>
          <h2 className="text-white fw-bold mt-3">Admin Login</h2>
          <p className="text-light opacity-75">
            Secure access to your control panel
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-4">
            <label className="form-label text-light fw-semibold">
              Email Address
            </label>
            <input
              type="email"
              className="form-control form-control-lg neon-input"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group mb-4 position-relative">
            <label className="form-label text-light fw-semibold">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              className="form-control form-control-lg neon-input pe-5"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="password-toggle text-light"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button
            className="btn btn-glow w-100 py-2 fw-bold"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <div className="d-flex align-items-center justify-content-center">
                <span className="spinner"></span>&nbsp;Authenticating...
              </div>
            ) : (
              "Sign In"
            )}
          </button>
        </form>
      </div>

    </div>
  );
};

export default AdminLogin;
