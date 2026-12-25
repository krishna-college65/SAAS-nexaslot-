import React, { useState } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";

function CustomerLogin() {
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter username and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/api/accounts/CustomerLogin/",
        {
          username: username,
          password: password,
        }
      );

      console.log("CUSTOMER LOGIN:", response.data);

      // ==========================================
      // SAVE CUSTOMER LOGIN
      // ==========================================

      localStorage.setItem(
        "customer_access",
        response.data.access
      );

      localStorage.setItem(
        "customer_refresh",
        response.data.refresh
      );

      localStorage.setItem(
        "customer_username",
        response.data.username
      );

      localStorage.setItem(
        "customer_role",
        response.data.role
      );

      // ==========================================
      // AFTER LOGIN
      // ==========================================

      // If user came from Check Appointment
      if (location.state?.fromAppointments) {
        navigate("/customer-appointments");
      } else {
        // Normal Try Out flow
        navigate("/ClientServices");
      }

    } catch (err) {
      console.error(
        "CUSTOMER LOGIN ERROR:",
        err.response?.data || err.message
      );

      const data = err.response?.data;

      setError(
        data?.detail ||
          data?.error ||
          data?.non_field_errors?.[0] ||
          "Invalid username or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-md-6 col-lg-5">

          {/* ======================================
              TITLE
          ====================================== */}

          <div className="text-center mb-4">

            <h2 className="fw-bold">
              Customer Login
            </h2>

            <p className="text-muted">
              Login to continue to NexaSlot.
            </p>

          </div>

          {/* ======================================
              LOGIN CARD
          ====================================== */}

          <div className="card border-0 shadow-sm">

            <div className="card-body p-4">

              <form onSubmit={handleLogin}>

                {/* USERNAME */}

                <div className="mb-3">

                  <label className="form-label fw-semibold">
                    Username
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) =>
                      setUsername(e.target.value)
                    }
                  />

                </div>

                {/* PASSWORD */}

                <div className="mb-3">

                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                  />

                </div>

                {/* ERROR */}

                {error && (
                  <div className="alert alert-danger">
                    {error}
                  </div>
                )}

                {/* LOGIN BUTTON */}

                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2 fw-semibold"
                  disabled={loading}
                >
                  {loading
                    ? "Logging in..."
                    : "Login"}
                </button>

              </form>

              {/* SIGNUP */}

              <div className="text-center mt-4">

                <span className="text-muted">
                  Don't have an account?{" "}
                </span>

                <Link
                  to="/customer-signup"
                  className="text-decoration-none fw-semibold"
                >
                  Create Account
                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CustomerLogin;