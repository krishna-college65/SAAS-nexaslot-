import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./BookingStep1.css";

function BookingStep1({
  service,
  booking,
  setBooking,
  slots = [],
  nextStep,
  calendarDates = [],
  selectDate,
}) {
  const [value, setValue] = useState(
    booking.appointment_date
      ? new Date(booking.appointment_date)
      : new Date()
  );

  // YYYY-MM-DD without timezone issue
  const formatDate = (date) => {
    const year = date.getFullYear();

    const month = String(date.getMonth() + 1).padStart(2, "0");

    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const getStatus = (date) => {
    const formatted = formatDate(date);

    const found = calendarDates.find(
      (item) => item.date === formatted
    );

    return found ? found.status : "Closed";
  };

  const handleDateClick = (date) => {
    setValue(date);

    const formatted = formatDate(date);

    if (getStatus(date) === "Available") {
      selectDate(formatted);
    } else {
      alert("This date is not available");
    }
  };

  const handleTimeSelect = (slot) => {
    setBooking((prev) => ({
      ...prev,
      appointment_time: slot,
    }));
  };

  console.log("CALENDAR DATA:", calendarDates);
  console.log("SLOTS DATA:", slots);
  console.log("SELECTED TIME:", booking.appointment_time);

  return (
    <div className="container-fluid py-4">
      <div className="row g-4">

        {/* SERVICE DETAILS */}

        <div className="col-lg-4">
          <div className="service-card sticky-top">

            <img
              src={
                service.image
                  ? service.image
                  : "https://via.placeholder.com/600x350"
              }
              alt={service.service_name}
              className="service-image"
            />

            <div className="service-body">

              <span className="badge bg-success mb-3">
                Available For Booking
              </span>

              <h2 className="fw-bold">
                {service.service_name}
              </h2>

              <p className="text-muted">
                {service.description}
              </p>

              <hr />

              <div className="d-flex justify-content-between">
                <span>Price</span>

                <strong className="text-success">
                  ₹ {service.price}
                </strong>
              </div>

            </div>
          </div>
        </div>

        {/* CALENDAR */}

        <div className="col-lg-8">
          <div className="booking-card">

            <h2 className="fw-bold mb-4">
              Select Appointment Date
            </h2>

            <Calendar
              value={value}
              onClickDay={handleDateClick}
              tileClassName={({ date }) => {
                const status = getStatus(date);

                if (status === "Available") {
                  return "available-day";
                }

                return "closed-day";
              }}
              tileContent={({ date }) => {
                const selected =
                  booking.appointment_date ===
                  formatDate(date);

                return selected ? (
                  <span className="selected-dot"></span>
                ) : null;
              }}
            />

            <div className="mt-3 d-flex gap-3">
              <span className="badge bg-success">
                Available
              </span>

              <span className="badge bg-secondary">
                Closed
              </span>
            </div>

            <hr className="my-4" />

            {/* TIME SLOTS */}

            <h3 className="fw-bold mb-4">
              Available Time Slots
            </h3>

            <div className="row">

              {slots.length > 0 ? (
                slots.map((slot) => (

                  <div
                    className="col-lg-3 col-md-4 col-6 mb-3"
                    key={slot}
                  >

                    <button
                      type="button"
                      className={
                        booking.appointment_time === slot
                          ? "btn btn-success w-100 active-slot"
                          : "btn btn-outline-success w-100"
                      }
                      onClick={() => handleTimeSelect(slot)}
                    >
                      {slot}
                    </button>

                  </div>

                ))
              ) : (

                <div className="alert alert-warning">
                  Select available date to see slots
                </div>

              )}

            </div>

            {/* SELECTED APPOINTMENT */}

            {booking.appointment_date && (
              <div className="selected-box mt-4">

                <h5 className="fw-bold">
                  Selected Appointment
                </h5>

                <hr />

                <p>
                  📅 Date :{" "}
                  <strong>
                    {booking.appointment_date}
                  </strong>
                </p>

                <p>
                  🕒 Time :{" "}
                  <strong>
                    {booking.appointment_time ||
                      "Not Selected"}
                  </strong>
                </p>

                <p>
                  Service :{" "}
                  <strong>
                    {service.service_name}
                  </strong>
                </p>

              </div>
            )}

            {/* NEXT BUTTON */}

            <div className="text-end mt-4">

              <button
                type="button"
                className="btn btn-success btn-lg px-5"
                disabled={
                  !booking.appointment_date ||
                  !booking.appointment_time
                }
                onClick={nextStep}
              >
                Next →
              </button>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingStep1;