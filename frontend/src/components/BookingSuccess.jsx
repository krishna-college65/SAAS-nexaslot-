import React from "react";
import { useNavigate } from "react-router-dom";

function BookingSuccess({
  service,
  booking,
  appointment,
}) {
  const navigate = useNavigate();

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
        return "badge bg-success";

      case "Completed":
        return "badge bg-primary";

      case "Cancelled":
        return "badge bg-danger";

      case "Pending":
      default:
        return "badge bg-warning text-dark";
    }
  };

  const appointmentDate =
    appointment?.appointment_date ||
    booking?.appointment_date;

  const appointmentTime =
    appointment?.appointment_time ||
    booking?.appointment_time;

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-md-8 col-lg-6">

          <div className="card border-0 shadow-lg">

            <div className="card-body p-4 p-md-5">

              {/* SUCCESS ICON */}

              <div className="text-center mb-4">

                <div
                  className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle bg-success text-white"
                  style={{
                    width: "80px",
                    height: "80px",
                    fontSize: "40px",
                  }}
                >
                  ✓
                </div>

                <h2 className="fw-bold">
                  Appointment Successfully Booked!
                </h2>

                <p className="text-muted mb-0">
                  Your appointment has been successfully
                  booked.
                </p>

              </div>

              <hr className="my-4" />

              {/* BOOKING ID */}

              <div className="text-center mb-4">

                <small className="text-muted">
                  Booking ID
                </small>

                <h3 className="fw-bold">
                  #{appointment?.id || "N/A"}
                </h3>

                <span
                  className={getStatusClass(
                    appointment?.status || "Pending"
                  )}
                >
                  {appointment?.status || "Pending"}
                </span>

              </div>

              {/* SERVICE */}

              <div className="bg-light rounded-3 p-3 mb-3">

                <small className="text-muted">
                  Service
                </small>

                <h5 className="fw-bold mb-1">
                  {appointment?.service_name ||
                    service?.service_name ||
                    "-"}
                </h5>

                {(appointment?.service_price ||
                  service?.price) && (
                  <p className="text-success fw-semibold mb-0">
                    ₹{" "}
                    {appointment?.service_price ||
                      service?.price}
                  </p>
                )}

              </div>

              {/* CUSTOMER */}

              <div className="bg-light rounded-3 p-3 mb-3">

                <h6 className="fw-bold mb-3">
                  Customer Details
                </h6>

                <p className="mb-2">
                  <strong>Name:</strong>{" "}
                  {appointment?.customer_name ||
                    "Customer"}
                </p>

                <p className="mb-2">
                  <strong>Email:</strong>{" "}
                  {appointment?.customer_email ||
                    "-"}
                </p>

                <p className="mb-0">
                  <strong>Phone:</strong>{" "}
                  {appointment?.customer_phone ||
                    "-"}
                </p>

              </div>

              {/* APPOINTMENT DETAILS */}

              <div className="bg-light rounded-3 p-3 mb-4">

                <h6 className="fw-bold mb-3">
                  Appointment Details
                </h6>

                <p className="mb-2">
                  <strong>📅 Date:</strong>{" "}
                  {formatDate(appointmentDate)}
                </p>

                <p className="mb-0">
                  <strong>🕒 Time:</strong>{" "}
                  {formatTime(appointmentTime)}
                </p>

              </div>

              {/* BUTTONS */}

              <div className="d-flex flex-column flex-md-row gap-2">

                <button
                  type="button"
                  className="btn btn-outline-primary w-100"
                  onClick={() => navigate("/")}
                >
                  Back to Home
                </button>

                <button
                  type="button"
                  className="btn btn-primary w-100"
                  onClick={() =>
                    navigate("/customer-appointments")
                  }
                >
                  My Appointments
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default BookingSuccess;