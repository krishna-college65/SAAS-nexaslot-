import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function BusinessProfile() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [business, setBusiness] = useState({
    business_name: "",
    business_type: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    description: "",
  });

  const handleChange = (e) => {
    setBusiness({
      ...business,
      [e.target.name]: e.target.value,
    });
  };

  const saveBusiness = async (e) => {
  e.preventDefault();

  setLoading(true);

  const token = localStorage.getItem("access");

  console.log("TOKEN:", token);

  const formData = new FormData();

  Object.keys(business).forEach((key) => {
    if (business[key] !== null) {
      formData.append(key, business[key]);
    }
  });

  console.log("Business Object:", business);

  console.log("FormData:");
  for (let pair of formData.entries()) {
    console.log(pair[0], ":", pair[1]);
  }

  try {
    const response = await axios.post(
      "http://127.0.0.1:8000/api/business/create/",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    console.log("SUCCESS:", response.data);

    alert("Business Profile Saved Successfully");

    navigate("/OwnerDashboard");
  } catch (err) {
    console.log("ERROR RESPONSE:", err.response?.data);
    console.log("STATUS:", err.response?.status);
    console.log(err);

    alert(
      JSON.stringify(
        err.response?.data || {
          error: "Something went wrong",
        }
      )
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5">
              <h2 className="fw-bold text-center mb-2">Business Profile</h2>

              <p className="text-center text-muted mb-5">
                Complete your business information before adding services.
              </p>

              <form onSubmit={saveBusiness}>
                {/* Business Information */}

                <div className="card border-0 bg-light mb-4">
                  <div className="card-header bg-primary text-white">
                    <h4 className="mb-0">Business Information</h4>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Business Name</label>

                    <input
                      type="text"
                      className="form-control"
                      name="business_name"
                      value={business.business_name}
                      onChange={handleChange}
                      placeholder="Example: Krishna Salon"
                      required
                    />
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">
                          Business Type
                        </label>

                        <input
                          type="text"
                          className="form-control"
                          name="business_type"
                          value={business.business_type}
                          onChange={handleChange}
                          placeholder="Example: Salon, Clinic, CA Office, Tattoo Studio"
                          required
                        />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">
                          Phone Number
                        </label>

                        <input
                          type="text"
                          className="form-control"
                          name="phone"
                          value={business.phone}
                          onChange={handleChange}
                          placeholder="9876543210"
                          required
                        />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">
                          Business Email
                        </label>

                        <input
                          type="email"
                          className="form-control"
                          name="email"
                          value={business.email}
                          onChange={handleChange}
                          placeholder="business@email.com"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Contact & Address */}

                <div className="card border-0 bg-light mb-4">
                  <div className="card-header bg-success text-white">
                    <h4 className="mb-0">Contact & Address</h4>
                  </div>

                  <div className="card-body">
                    <div className="row">
                      <div className="col-12 mb-3">
                        <label className="form-label fw-bold">
                          Business Address
                        </label>

                        <textarea
                          rows="3"
                          className="form-control"
                          name="address"
                          value={business.address}
                          onChange={handleChange}
                          placeholder="Enter Complete Business Address"
                          required
                        />
                      </div>

                      <div className="col-md-4 mb-3">
                        <label className="form-label fw-bold">City</label>

                        <input
                          type="text"
                          className="form-control"
                          name="city"
                          value={business.city}
                          onChange={handleChange}
                          placeholder="Mumbai"
                          required
                        />
                      </div>

                      <div className="col-md-4 mb-3">
                        <label className="form-label fw-bold">State</label>

                        <input
                          type="text"
                          className="form-control"
                          name="state"
                          value={business.state}
                          onChange={handleChange}
                          placeholder="Maharashtra"
                          required
                        />
                      </div>

                      <div className="col-md-4 mb-3">
                        <label className="form-label fw-bold">Pincode</label>

                        <input
                          type="text"
                          className="form-control"
                          name="pincode"
                          value={business.pincode}
                          onChange={handleChange}
                          placeholder="400001"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* About Business */}

                <div className="card border-0 bg-light mb-4">
                  <div className="card-header bg-warning">
                    <h4 className="mb-0 text-dark">About Business</h4>
                  </div>

                  <div className="card-body">
                    <label className="form-label fw-bold">
                      Business Description
                    </label>

                    <textarea
                      rows="5"
                      className="form-control"
                      name="description"
                      value={business.description}
                      onChange={handleChange}
                      placeholder="Write a short description about your business..."
                    />
                  </div>
                </div>

                {/* Buttons */}

                <div className="d-flex justify-content-end gap-3 mt-4">
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-lg px-4"
                    onClick={() => navigate("/OwnerDashboard")}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg px-5"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                        ></span>
                        Saving...
                      </>
                    ) : (
                      "Save Business Profile"
                    )}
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

export default BusinessProfile;
