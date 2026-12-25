import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function OwnerLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const login = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/accounts/OwnerLogin/",
        formData,
      );

      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);
      localStorage.setItem("username", response.data.username);
      localStorage.setItem("role", response.data.role);

      alert("Login Successful");

      navigate("/OwnerDashboard");
    } catch (err) {
      console.log("LOGIN ERROR:", err.response);
      console.log("DATA:", err.response?.data);
      console.log("STATUS:", err.response?.status);

      setError(
        err.response?.data?.detail ||
          err.response?.data?.error ||
          "Invalid Username or Password",
      );
    }

    setLoading(false);
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-5">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5">
              <h2 className="text-center fw-bold mb-3">Business Owner Login</h2>

              <p className="text-center text-muted mb-4">
                Welcome back to NexaSlot
              </p>

              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={login}>
                <div className="mb-3">
                  <label className="form-label">Username</label>

                  <input
                    type="text"
                    name="username"
                    className="form-control"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>

                  <div className="input-group">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      className="form-control"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />

                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <div className="d-flex justify-content-between mb-4">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" />

                    <label className="form-check-label">Remember Me</label>
                  </div>

                  <Link to="/forgot-password" className="text-decoration-none">
                    Forgot Password?
                  </Link>
                </div>

                <button className="btn btn-primary w-100" disabled={loading}>
                  {loading ? "Logging In..." : "Login"}
                </button>
              </form>

              <hr />

              <p className="text-center">
                Don't have an account?
                <Link className="ms-2" to="/OwnerSignup">
                  Register
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OwnerLogin;
