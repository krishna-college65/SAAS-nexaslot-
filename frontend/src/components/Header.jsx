import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const [showProfile, setShowProfile] = useState(false);

  const customerToken = localStorage.getItem("customer_access");
  const customerUsername =
    localStorage.getItem("customer_username");

  const isCustomerLoggedIn = !!customerToken;

  const handleLogout = () => {
    localStorage.removeItem("customer_access");
    localStorage.removeItem("customer_refresh");
    localStorage.removeItem("customer_username");
    localStorage.removeItem("customer_role");

    setShowProfile(false);

    navigate("/");
  };

  const handleClientClick = () => {
    const modalElement =
      document.getElementById("profileModal");

    const modal = window.bootstrap.Modal.getInstance(
      modalElement
    );

    if (modal) {
      modal.hide();
    }

    navigate("/customer-signup");
  };

  const handleOwnerClick = () => {
    const modalElement =
      document.getElementById("profileModal");

    const modal = window.bootstrap.Modal.getInstance(
      modalElement
    );

    if (modal) {
      modal.hide();
    }

    navigate("/OwnerSignup");
  };

  const handleAdminClick = () => {
    const modalElement =
      document.getElementById("profileModal");

    const modal = window.bootstrap.Modal.getInstance(
      modalElement
    );

    if (modal) {
      modal.hide();
    }

    navigate("/login");
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}

      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 py-3">
        <div className="container-fluid">

          {/* LOGO */}

          <Link
            className="navbar-brand fw-bold fs-2"
            to="/"
          >
            NexaSlot
          </Link>

          {/* MOBILE TOGGLE */}

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* MENU */}

          <div
            className="collapse navbar-collapse"
            id="navbarNav"
          >

            <ul className="navbar-nav mx-auto gap-lg-4">

              <li className="nav-item">
                <Link
                  className="nav-link fs-5"
                  to="/"
                >
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link fs-5"
                  to="/features"
                >
                  Features
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link fs-5"
                  to="/ClientServices"
                >
                  Services
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link fs-5"
                  to="/pricing"
                >
                  Pricing
                </Link>
              </li>

            </ul>

            {/* ================= RIGHT SIDE ================= */}

            <div className="d-flex align-items-center gap-2">

              {/* ================= TRY OUT ================= */}

              <button
                className="btn btn-primary px-4 py-2 rounded-pill fw-semibold"
                data-bs-toggle="modal"
                data-bs-target="#profileModal"
              >
                Try Out
              </button>

              {/* ================= CUSTOMER PROFILE ================= */}

              {isCustomerLoggedIn && (
                <div className="position-relative">

                  <button
                    type="button"
                    className="btn btn-light px-3 py-2 rounded-pill fw-semibold"
                    onClick={() =>
                      setShowProfile(!showProfile)
                    }
                  >
                    👤{" "}
                    {customerUsername || "Profile"}{" "}
                    <span className="ms-1">
                      ▾
                    </span>
                  </button>

                  {showProfile && (
                    <div
                      className="position-absolute end-0 mt-2 bg-white shadow rounded-3 overflow-hidden"
                      style={{
                        minWidth: "220px",
                        zIndex: 1050,
                      }}
                    >

                      {/* USER INFO */}

                      <div className="px-3 py-3 border-bottom">
                        <div className="fw-bold">
                          {customerUsername}
                        </div>

                        <small className="text-muted">
                          Customer
                        </small>
                      </div>

                      {/* MY APPOINTMENTS */}

                      <button
                        type="button"
                        className="dropdown-item px-3 py-3"
                        onClick={() => {
                          setShowProfile(false);
                          navigate(
                            "/customer-appointments"
                          );
                        }}
                      >
                        📅 My Appointments
                      </button>

                      {/* LOGOUT */}

                      <button
                        type="button"
                        className="dropdown-item px-3 py-3 text-danger"
                        onClick={handleLogout}
                      >
                        🚪 Logout
                      </button>

                    </div>
                  )}

                </div>
              )}

            </div>

          </div>
        </div>
      </nav>

      {/* ================================================= */}
      {/* TRY OUT MODAL */}
      {/* ================================================= */}

      <div
        className="modal fade"
        id="profileModal"
        tabIndex="-1"
        aria-labelledby="profileModalLabel"
        aria-hidden="true"
      >

        <div className="modal-dialog modal-dialog-centered">

          <div className="modal-content">

            <div className="modal-header">

              <h3
                className="modal-title"
                id="profileModalLabel"
              >
                Choose Your Profile
              </h3>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>

            </div>

            <div className="modal-body p-0">

              <div className="list-group list-group-flush">

                {/* AS CLIENT */}

                <button
                  type="button"
                  className="list-group-item list-group-item-action fs-5 py-3"
                  onClick={handleClientClick}
                >
                  👤 As a Client
                </button>

                {/* BUSINESS OWNER */}

                <button
                  type="button"
                  className="list-group-item list-group-item-action fs-5 py-3"
                  onClick={handleOwnerClick}
                >
                  🏢 As a Business Owner
                </button>

                {/* ADMIN */}

                <button
                  type="button"
                  className="list-group-item list-group-item-action fs-5 py-3"
                  onClick={handleAdminClick}
                >
                  ⚙️ As a Admin
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Header;