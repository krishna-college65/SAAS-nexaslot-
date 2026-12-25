import React, { useEffect, useState } from "react";
import axios from "axios";

function Availability() {
  const WEEK_DAYS = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState("");

  const [availability, setAvailability] = useState(
    WEEK_DAYS.map((day) => ({
      day,
      enabled: false,
      start_time: "09:00",
      end_time: "18:00",
    })),
  );

  useEffect(() => {
    loadServices();
  }, []);

  // ==========================
  // LOAD OWNER SERVICES
  // ==========================

  const loadServices = async () => {
    try {
      const token = localStorage.getItem("access");

      console.log("TOKEN:", token);

      const res = await axios.get(
        "http://127.0.0.1:8000/api/services/my-services/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      console.log("OWNER SERVICES:", res.data);

      setServices(res.data);
    } catch (err) {
      console.log("STATUS:", err.response?.status);
      console.log("DATA:", err.response?.data);
    }
  };

  // ==========================
  // ENABLE / DISABLE DAY
  // ==========================

  const handleCheckbox = (index) => {
    const data = [...availability];

    data[index].enabled = !data[index].enabled;

    setAvailability(data);
  };

  // ==========================
  // CHANGE TIME
  // ==========================

  const handleTimeChange = (index, field, value) => {
    const data = [...availability];

    data[index][field] = value;

    setAvailability(data);
  };

  // ==========================
  // SAVE AVAILABILITY
  // ==========================

  const saveAvailability = async (e) => {
    e.preventDefault();

    if (!selectedService) {
      alert("Please select a service.");
      return;
    }

    const selectedDays = availability.filter((item) => item.enabled);

    if (selectedDays.length === 0) {
      alert("Please select at least one day.");
      return;
    }

    try {
      const token = localStorage.getItem("access");

      for (const item of selectedDays) {
        await axios.post(
          "http://127.0.0.1:8000/api/availability/create/",
          {
            service: selectedService,
            day: item.day,
            start_time: item.start_time,
            end_time: item.end_time,
            is_closed: false,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      }

      alert("Availability Saved Successfully");
    } catch (err) {
      console.log(err.response?.data || err);

      alert("Unable to save availability.");
    }
  };

  return (
    <div className="container py-5">
      <div className="card shadow-lg">
        <div className="card-header bg-primary text-white">
          <h3>Weekly Availability</h3>
        </div>

        <div className="card-body">
          {/* SERVICE DROPDOWN */}

          <div className="mb-4">
            <label className="form-label fw-bold">Select Service</label>
            <p>Total Services: {services.length}</p>
            <select
              className="form-select"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
            >
              <option value="">-- Select Service --</option>

              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.service_name}
                </option>
              ))}
              <pre>{JSON.stringify(services, null, 2)}</pre>
            </select>
          </div>

          <form onSubmit={saveAvailability}>
            <div className="table-responsive">
              <table className="table table-bordered">
                <thead className="table-primary">
                  <tr>
                    <th>Available</th>
                    <th>Day</th>
                    <th>Start Time</th>
                    <th>End Time</th>
                  </tr>
                </thead>

                <tbody>
                  {availability.map((item, index) => (
                    <tr key={item.day}>
                      <td>
                        <input
                          type="checkbox"
                          checked={item.enabled}
                          onChange={() => handleCheckbox(index)}
                        />
                      </td>

                      <td>{item.day}</td>

                      <td>
                        <input
                          type="time"
                          className="form-control"
                          value={item.start_time}
                          disabled={!item.enabled}
                          onChange={(e) =>
                            handleTimeChange(
                              index,
                              "start_time",
                              e.target.value,
                            )
                          }
                        />
                      </td>

                      <td>
                        <input
                          type="time"
                          className="form-control"
                          value={item.end_time}
                          disabled={!item.enabled}
                          onChange={(e) =>
                            handleTimeChange(index, "end_time", e.target.value)
                          }
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button className="btn btn-success w-100 mt-3" type="submit">
              Save Weekly Availability
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Availability;
