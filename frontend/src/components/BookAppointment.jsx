import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

import BookingStep1 from "./BookingStep1";
import BookingSuccess from "./BookingSuccess";

function BookAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [step, setStep] = useState(1);

  const [service, setService] = useState(null);
  const [slots, setSlots] = useState([]);
  const [calendarDates, setCalendarDates] = useState([]);

  const [createdAppointment, setCreatedAppointment] = useState(null);

  const [booking, setBooking] = useState({
    appointment_date: "",
    appointment_time: "",
  });

  // ==========================================
  // LOAD SERVICE
  // ==========================================

  useEffect(() => {
    loadService();
  }, [id]);

  const loadService = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/api/services/${id}/`
      );

      console.log("SERVICE DATA:", response.data);

      setService(response.data);

      await loadCalendar(response.data.id);
    } catch (err) {
      console.error(
        "SERVICE LOAD ERROR:",
        err.response?.data || err.message
      );
    }
  };

  // ==========================================
  // LOAD CALENDAR
  // ==========================================

  const loadCalendar = async (serviceId) => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/api/availability/calendar/?service=${serviceId}`
      );

      console.log("CALENDAR DATA:", response.data);

      setCalendarDates(response.data);
    } catch (err) {
      console.error(
        "CALENDAR ERROR:",
        err.response?.data || err.message
      );

      setCalendarDates([]);
    }
  };

  // ==========================================
  // LOAD SLOTS
  // ==========================================

  const loadSlots = async (date, serviceId) => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/api/availability/slots/?service=${serviceId}&date=${date}`
      );

      console.log("SLOTS DATA:", response.data);

      setSlots(response.data);
    } catch (err) {
      console.error(
        "SLOTS ERROR:",
        err.response?.data || err.message
      );

      setSlots([]);
    }
  };

  // ==========================================
  // SELECT DATE
  // ==========================================

  const selectDate = (date) => {
    setBooking((prev) => ({
      ...prev,
      appointment_date: date,
      appointment_time: "",
    }));

    setSlots([]);

    if (service?.id) {
      loadSlots(date, service.id);
    }
  };

  // ==========================================
  // NEXT
  // ==========================================

  const nextStep = () => {
    if (!booking.appointment_date) {
      alert("Please select appointment date.");
      return;
    }

    if (!booking.appointment_time) {
      alert("Please select appointment time.");
      return;
    }

    setStep(2);
  };

  // ==========================================
  // BACK
  // ==========================================

  const prevStep = () => {
    setStep(1);
  };

  // ==========================================
  // CONFIRM BOOKING
  // ==========================================

  const bookAppointment = async () => {
    const customerToken =
      localStorage.getItem("customer_access");

    // Customer must be logged in
    if (!customerToken) {
      alert("Please login as a customer before booking.");

      navigate("/customer-login");

      return;
    }

    if (!booking.appointment_date) {
      alert("Please select appointment date.");
      setStep(1);
      return;
    }

    if (!booking.appointment_time) {
      alert("Please select appointment time.");
      setStep(1);
      return;
    }

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/appointments/create/",
        {
          service: Number(id),
          appointment_date: booking.appointment_date,
          appointment_time: booking.appointment_time,
        },
        {
          headers: {
            Authorization: `Bearer ${customerToken}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log(
        "BOOKING SUCCESS:",
        response.data
      );

      setCreatedAppointment(response.data);

      setBookingSuccess(true);

    } catch (err) {
      console.error(
        "BOOKING ERROR:",
        err.response?.data || err.message
      );

      const errorData = err.response?.data;

      // Slot already booked
      if (
        errorData?.error ===
        "This slot is already booked."
      ) {
        alert(
          "This slot has already been booked. Please select another time."
        );

        if (booking.appointment_date && service?.id) {
          loadSlots(
            booking.appointment_date,
            service.id
          );
        }

        return;
      }

      // Login/token problem
      if (
        err.response?.status === 401 ||
        err.response?.status === 403
      ) {
        localStorage.removeItem(
          "customer_access"
        );

        localStorage.removeItem(
          "customer_refresh"
        );

        alert(
          "Your login session has expired. Please login again."
        );

        navigate("/customer-login");

        return;
      }

      alert(
        errorData?.error ||
          errorData?.detail ||
          "Booking failed. Please try again."
      );
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (!service) {
    return (
      <h3 className="text-center mt-5">
        Loading...
      </h3>
    );
  }

  // ==========================================
  // SUCCESS
  // ==========================================

  if (bookingSuccess) {
    return (
      <BookingSuccess
        service={service}
        booking={booking}
        appointment={createdAppointment}
      />
    );
  }

  // ==========================================
  // BOOKING PAGE
  // ==========================================

  return (
    <>
      {step === 1 && (
        <BookingStep1
          service={service}
          booking={booking}
          slots={slots}
          nextStep={nextStep}
          calendarDates={calendarDates}
          selectDate={selectDate}
          setBooking={setBooking}
        />
      )}

      {step === 2 && (
        <div className="container py-5">

          <div className="row justify-content-center">

            <div className="col-md-7 col-lg-6">

              <div className="card border-0 shadow-sm">

                <div className="card-body p-4">

                  <h3 className="fw-bold mb-4 text-center">
                    Confirm Appointment
                  </h3>

                  <div className="mb-3">
                    <strong>
                      Service:
                    </strong>{" "}
                    {service.service_name}
                  </div>

                  <div className="mb-3">
                    <strong>
                      Date:
                    </strong>{" "}
                    {booking.appointment_date}
                  </div>

                  <div className="mb-4">
                    <strong>
                      Time:
                    </strong>{" "}
                    {booking.appointment_time}
                  </div>

                  <div className="d-flex gap-2">

                    <button
                      type="button"
                      className="btn btn-outline-secondary w-50"
                      onClick={prevStep}
                    >
                      Back
                    </button>

                    <button
                      type="button"
                      className="btn btn-primary w-50"
                      onClick={bookAppointment}
                    >
                      Confirm Booking
                    </button>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      )}
    </>
  );
}

export default BookAppointment;