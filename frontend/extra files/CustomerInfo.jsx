import React from "react";

function CustomerInfo({
  service,
  booking,
  handleChange,
  prevStep,
  bookAppointment,
}) {
  return (
    <div className="container py-5">

      <div className="row g-4 align-items-stretch">

        {/* LEFT - BOOKING SUMMARY */}
        <div className="col-lg-4 d-flex">

          <div
            className="card shadow border-0 rounded-4 w-100"
            style={{ minHeight: "100%" }}
          >

            <img
              src={service.image}
              alt={service.service_name}
              className="card-img-top rounded-top-4"
              style={{
                height: "250px",
                objectFit: "cover",
              }}
            />

            <div className="card-body p-4">

              <h3 className="mb-3">
                {service.service_name}
              </h3>

              <h5 className="text-success mb-4">
                ₹ {service.price}
              </h5>

              <hr />

              <div className="mb-3">
                <strong>Date:</strong>
                <span className="ms-2">
                  {booking.appointment_date}
                </span>
              </div>

              <div className="mb-3">
                <strong>Time:</strong>
                <span className="ms-2">
                  {booking.appointment_time}
                </span>
              </div>

            </div>

          </div>

        </div>


        {/* RIGHT - CUSTOMER INFORMATION */}
        <div className="col-lg-8 d-flex">

          <div className="card shadow border-0 rounded-4 w-100">

            <div className="card-body p-4">

              <h2 className="mb-4">
                Customer Information
              </h2>

              <form onSubmit={bookAppointment}>

                {/* CUSTOMER NAME */}
                <div className="row align-items-center mb-3">

                  <label className="col-md-3 col-form-label fw-semibold">
                    Customer Name
                  </label>

                  <div className="col-md-9">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                      name="customer_name"
                      value={booking.customer_name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>


                {/* PHONE */}
                <div className="row align-items-center mb-3">

                  <label className="col-md-3 col-form-label fw-semibold">
                    Phone Number
                  </label>

                  <div className="col-md-9">
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Enter phone number"
                      name="customer_phone"
                      value={booking.customer_phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>


                {/* EMAIL */}
                <div className="row align-items-center mb-3">

                  <label className="col-md-3 col-form-label fw-semibold">
                    Email
                  </label>

                  <div className="col-md-9">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter email address"
                      name="customer_email"
                      value={booking.customer_email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>


                {/* GENDER */}
                <div className="row align-items-center mb-3">

                  <label className="col-md-3 col-form-label fw-semibold">
                    Gender
                  </label>

                  <div className="col-md-9">

                    <select
                      className="form-select"
                      name="gender"
                      value={booking.gender}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Select Gender
                      </option>

                      <option value="Male">
                        Male
                      </option>

                      <option value="Female">
                        Female
                      </option>

                      <option value="Other">
                        Other
                      </option>

                    </select>

                  </div>

                </div>


                {/* ADDRESS */}
                <div className="row align-items-start mb-4">

                  <label className="col-md-3 col-form-label fw-semibold">
                    Address
                  </label>

                  <div className="col-md-9">

                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Enter your address"
                      name="address"
                      value={booking.address}
                      onChange={handleChange}
                      required
                    />

                  </div>

                </div>


                {/* BUTTONS */}
                <div className="d-flex justify-content-between mt-4">

                  <button
                    type="button"
                    className="btn btn-secondary px-4"
                    onClick={prevStep}
                  >
                    ← Back
                  </button>

                  <button
                    type="submit"
                    className="btn btn-success px-5"
                  >
                    Confirm Booking
                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CustomerInfo;