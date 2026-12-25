import React, { useEffect, useState } from "react";
import axios from "axios";

function Appointments() {

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    loadAppointments();
  }, []);

  // ==============================
  // LOAD OWNER APPOINTMENTS
  // ==============================

  const loadAppointments = async () => {

    try {

      const token = localStorage.getItem("access");

      if (!token) {
        setError("Please login as Business Owner.");
        setLoading(false);
        return;
      }

      const response = await axios.get(
        "http://127.0.0.1:8000/api/appointments/owner/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAppointments(response.data);
      setError("");

    } catch (error) {

      console.error(
        "Load appointments error:",
        error.response?.data || error
      );

      if (error.response?.status === 401) {

        setError(
          "Your login session has expired. Please login again."
        );

      } else {

        setError(
          error.response?.data?.error ||
          "Unable to load appointments."
        );
      }

    } finally {

      setLoading(false);

    }
  };


  // ==============================
  // CHANGE APPOINTMENT STATUS
  // ==============================

  const changeStatus = async (appointmentId, newStatus) => {

    try {

      setUpdatingId(appointmentId);

      const token = localStorage.getItem("access");

      const response = await axios.patch(
        `http://127.0.0.1:8000/api/appointments/owner/${appointmentId}/status/`,
        {
          status: newStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      // Update only the changed appointment
      setAppointments((currentAppointments) =>
        currentAppointments.map((appointment) =>
          appointment.id === appointmentId
            ? response.data
            : appointment
        )
      );

    } catch (error) {

      console.error(
        "Status update error:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.error ||
        "Unable to update appointment status."
      );

    } finally {

      setUpdatingId(null);

    }
  };


  // ==============================
  // DATE FORMAT
  // ==============================

  const formatDate = (date) => {

    if (!date) {
      return "-";
    }

    const newDate = new Date(date);

    return newDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };


  // ==============================
  // TIME FORMAT
  // ==============================

  const formatTime = (time) => {

    if (!time) {
      return "-";
    }

    const [hours, minutes] = time.split(":");

    const date = new Date();

    date.setHours(Number(hours));
    date.setMinutes(Number(minutes));

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };


  // ==============================
  // LOADING
  // ==============================

  if (loading) {

    return (
      <div className="container-fluid py-5">

        <div className="text-center">

          <div
            className="spinner-border text-primary mb-3"
            role="status"
          ></div>

          <h5>Loading appointments...</h5>

        </div>

      </div>
    );
  }


  // ==============================
  // ERROR
  // ==============================

  if (error) {

    return (
      <div className="container-fluid py-4">

        <div className="alert alert-danger">

          <h5 className="alert-heading">
            Appointment Error
          </h5>

          <p className="mb-0">
            {error}
          </p>

        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            setLoading(true);
            setError("");
            loadAppointments();
          }}
        >
          Try Again
        </button>

      </div>
    );
  }


  // ==============================
  // MAIN PAGE
  // ==============================

  return (

    <div className="container-fluid py-4">

      {/* PAGE HEADER */}

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h2 className="fw-bold mb-1">
            Appointments
          </h2>

          <p className="text-muted mb-0">
            Manage your customer appointments
          </p>

        </div>

        <div className="badge bg-primary fs-6 px-3 py-2">

          Total: {appointments.length}

        </div>

      </div>


      {/* NO APPOINTMENTS */}

      {appointments.length === 0 ? (

        <div className="card border-0 shadow-sm">

          <div className="card-body text-center py-5">

            <div
              style={{
                fontSize: "50px",
                marginBottom: "15px",
              }}
            >
              📅
            </div>

            <h4>
              No Appointments Yet
            </h4>

            <p className="text-muted mb-0">
              Customer bookings will appear here.
            </p>

          </div>

        </div>

      ) : (

        /* APPOINTMENT CARDS */

        <div className="row g-4">

          {appointments.map((appointment) => (

            <div
              className="col-lg-6 col-xl-4"
              key={appointment.id}
            >

              <div className="card h-100 border-0 shadow-sm">

                <div className="card-body">

                  {/* CUSTOMER HEADER */}

                  <div className="d-flex justify-content-between align-items-start">

                    <div>

                      <h5 className="fw-bold mb-1">
                        {appointment.customer_name}
                      </h5>

                      <small className="text-muted">
                        Appointment #{appointment.id}
                      </small>

                    </div>

                    <span
                      className={`badge ${
                        appointment.status === "Pending"
                          ? "bg-warning text-dark"
                          : appointment.status === "Confirmed"
                          ? "bg-success"
                          : appointment.status === "Completed"
                          ? "bg-primary"
                          : "bg-danger"
                      }`}
                    >
                      {appointment.status}
                    </span>

                  </div>


                  <hr />


                  {/* SERVICE */}

                  <div className="mb-2">

                    <strong>
                      Service:
                    </strong>{" "}

                    {appointment.service}

                  </div>


                  {/* PHONE */}

                  <div className="mb-2">

                    <strong>
                      Phone:
                    </strong>{" "}

                    {appointment.customer_phone}

                  </div>


                  {/* EMAIL */}

                  <div className="mb-2">

                    <strong>
                      Email:
                    </strong>{" "}

                    {appointment.customer_email}

                  </div>


                  {/* GENDER */}

                  {appointment.gender && (

                    <div className="mb-2">

                      <strong>
                        Gender:
                      </strong>{" "}

                      {appointment.gender}

                    </div>

                  )}


                  {/* ADDRESS */}

                  {appointment.address && (

                    <div className="mb-2">

                      <strong>
                        Address:
                      </strong>{" "}

                      {appointment.address}

                    </div>

                  )}


                  {/* DATE / TIME */}

                  <div className="bg-light rounded p-3 mt-3 mb-3">

                    <div className="mb-2">

                      <strong>
                        📅 Date:
                      </strong>{" "}

                      {formatDate(
                        appointment.appointment_date
                      )}

                    </div>

                    <div>

                      <strong>
                        🕐 Time:
                      </strong>{" "}

                      {formatTime(
                        appointment.appointment_time
                      )}

                    </div>

                  </div>


                  {/* STATUS */}

                  <label className="form-label fw-semibold">

                    Appointment Status

                  </label>

                  <select
                    className="form-select mb-3"
                    value={appointment.status}
                    disabled={updatingId === appointment.id}
                    onChange={(e) =>
                      changeStatus(
                        appointment.id,
                        e.target.value
                      )
                    }
                  >

                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Confirmed">
                      Confirmed
                    </option>

                    <option value="Completed">
                      Completed
                    </option>

                    <option value="Cancelled">
                      Cancelled
                    </option>

                  </select>


                  {/* UPDATING MESSAGE */}

                  {updatingId === appointment.id && (

                    <div className="text-center text-muted">

                      Updating status...

                    </div>

                  )}

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Appointments;