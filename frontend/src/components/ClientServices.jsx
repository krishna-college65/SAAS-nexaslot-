import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ClientServices() {
  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/services/");

      // Handle both response formats
      if (Array.isArray(res.data)) {
        setServices(res.data);
      } else if (res.data.results) {
        setServices(res.data.results);
      } else {
        setServices([]);
      }
    } catch (error) {
      console.log("Service Fetch Error:", error);

      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <h4>Loading Services...</h4>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Our Services</h2>

        <p className="text-muted">
          Choose your preferred service and book instantly.
        </p>
      </div>

      {services.length === 0 ? (
        <div className="text-center">
          <h5 className="text-muted">No services available.</h5>
        </div>
      ) : (
        <div className="row">
          {services.map((service) => (
            <div className="col-lg-4 col-md-6 mb-4" key={service.id}>
              <div className="card shadow border-0 h-100 rounded-4">
                {service.image && (
                  <img
                    src={
                      service.image.startsWith("http")
                        ? service.image
                        : `http://127.0.0.1:8000${service.image}`
                    }
                    alt={service.service_name}
                    className="card-img-top"
                    style={{
                      height: "220px",
                      objectFit: "cover",
                    }}
                  />
                )}

                <div className="card-body">
                  {service.category_name && (
                    <span className="badge bg-primary mb-2">
                      {service.category_name}
                    </span>
                  )}

                  <h4 className="fw-bold">{service.service_name}</h4>

                  <p className="text-muted">
                    {service.description || "Professional service"}
                  </p>

                  <h5 className="text-success fw-bold">₹ {service.price}</h5>

                  <button
                    className="btn btn-primary w-100 mt-3"
                    onClick={() => navigate(`/book/${service.id}`)}
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ClientServices;
