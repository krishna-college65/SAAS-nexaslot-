import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CustomerAppointments() {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("customer_access");

  useEffect(() => {
    if (!token) {
      navigate("/customer-login");
      return;
    }

    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://127.0.0.1:8000/api/appointments/customer/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(
        "CUSTOMER APPOINTMENTS:",
        response.data
      );

      setAppointments(response.data);
    } catch (err) {
      console.error(
        "APPOINTMENTS ERROR:",
        err.response?.data || err.message
      );

      if (
        err.response?.status === 401 ||
        err.response?.status === 403
      ) {
        localStorage.removeItem("customer_access");
        localStorage.removeItem("customer_refresh");
        localStorage.removeItem("customer_username");
        localStorage.removeItem("customer_role");

        navigate("/customer-login");
        return;
      }

      setError(
        err.response?.data?.error ||
          "Unable to load appointments."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "-";

    const [hours, minutes] = time.split(":");

    const date = new Date();

    date.setHours(
      Number(hours),
      Number(minutes)
    );

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-success";

      case "Completed":
        return "bg-primary";

      case "Cancelled":
        return "bg-danger";

      case "Pending":
      default:
        return "bg-warning text-dark";
    }
  };

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="container py-5 text-center">

        <div
          className="spinner-border text-primary"
          role="status"
        ></div>

        <p className="mt-3">
          Loading your appointments...
        </p>

      </div>
    );
  }

  // =========================
  // PAGE
  // =========================

  return (
    <div className="container py-5">

      {/* PAGE HEADER */}

      <div className="text-center mb-5">

        <h1 className="fw-bold">
          My Appointments
        </h1>

        <p className="text-muted">
          View and track all your appointments
        </p>

      </div>

      {/* ERROR */}

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {/* NO APPOINTMENTS */}

      {!error && appointments.length === 0 && (
        <div className="card border-0 shadow-sm">

          <div className="card-body text-center py-5">

            <h3 className="fw-bold">
              No Appointments Yet
            </h3>

            <p className="text-muted">
              You have not booked any appointments yet.
            </p>

            <button
              className="btn btn-primary px-4"
              onClick={() =>
                navigate("/ClientServices")
              }
            >
              Browse Services
            </button>

          </div>

        </div>
      )}

      {/* APPOINTMENTS */}

      <div className="row g-4">

        {appointments.map((appointment) => (

          <div
            className="col-md-6 col-lg-4"
            key={appointment.id}
          >

            <div className="card h-100 border-0 shadow-sm">

              <div className="card-body p-4">

                {/* BOOKING ID + STATUS */}

                <div className="d-flex justify-content-between align-items-start mb-3">

                  <div>

                    <small className="text-muted">
                      Booking ID
                    </small>

                    <h5 className="fw-bold mb-0">
                      #{appointment.id}
                    </h5>

                  </div>

                  <span
                    className={`badge ${getStatusClass(
                      appointment.status
                    )}`}
                  >
                    {appointment.status}
                  </span>

                </div>

                <hr />

                {/* SERVICE */}

                <div className="mb-3">

                  <small className="text-muted">
                    Service
                  </small>

                  <h4 className="fw-bold mb-1">
                    {appointment.service_name ||
                      `Service #${appointment.service}`}
                  </h4>

                  {appointment.service_price && (
                    <p className="text-success fw-semibold mb-0">
                      ₹ {appointment.service_price}
                    </p>
                  )}

                </div>

                {/* CUSTOMER */}

                <div className="mb-3">

                  <small className="text-muted">
                    Customer
                  </small>

                  <p className="mb-1 fw-semibold">
                    {appointment.customer_name ||
                      "Customer"}
                  </p>

                  {appointment.customer_email && (
                    <p className="mb-1 small">
                      📧 {appointment.customer_email}
                    </p>
                  )}

                  {appointment.customer_phone && (
                    <p className="mb-0 small">
                      📱 {appointment.customer_phone}
                    </p>
                  )}

                </div>

                {/* DATE */}

                <div className="mb-3">

                  <small className="text-muted">
                    Appointment Date
                  </small>

                  <p className="fw-semibold mb-0">
                    📅{" "}
                    {formatDate(
                      appointment.appointment_date
                    )}
                  </p>

                </div>

                {/* TIME */}

                <div className="mb-3">

                  <small className="text-muted">
                    Appointment Time
                  </small>

                  <p className="fw-semibold mb-0">
                    🕒{" "}
                    {formatTime(
                      appointment.appointment_time
                    )}
                  </p>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* BROWSE MORE */}

      {appointments.length > 0 && (
        <div className="text-center mt-5">

          <button
            className="btn btn-outline-primary px-4"
            onClick={() =>
              navigate("/ClientServices")
            }
          >
            Browse More Services
          </button>

        </div>
      )}

    </div>
  );
}

export default CustomerAppointments;