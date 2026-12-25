import React, { useEffect, useState } from "react";
import axios from "axios";

function Services() {
  const token = localStorage.getItem("access");

  const [loading, setLoading] = useState(false);

  const [categories, setCategories] = useState([]);

  const [services, setServices] = useState([]);

  const [newCategory, setNewCategory] = useState("");

  const [service, setService] = useState({
    service_name: "",
    category: "",
    price: "",
    description: "",
    image: null,
    is_active: true,
  });

  useEffect(() => {
    fetchCategories();
    fetchServices();
  }, []);

  // ==========================
  // Fetch Categories
  // ==========================

  const fetchCategories = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/services/categories/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setCategories(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // Fetch Owner Services
  // ==========================

  const fetchServices = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/services/my-services/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setServices(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // Input Change
  // ==========================

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setService({
      ...service,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // ==========================
  // Image Upload
  // ==========================

  const handleImage = (e) => {
    setService({
      ...service,
      image: e.target.files[0],
    });
  };
  // ==========================
  // Add Category
  // ==========================

  const addCategory = async () => {
    if (newCategory.trim() === "") {
      alert("Enter Category Name");
      return;
    }

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/services/categories/create/",
        {
          category_name: newCategory,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Category Added Successfully");

      setNewCategory("");

      fetchCategories();
    } catch (err) {
      console.log(err.response?.data || err);
      alert("Unable to Add Category");
    }
  };

  // ==========================
  // Save Service
  // ==========================

  const saveService = async (e) => {
    e.preventDefault();

    if (categories.length === 0) {
      alert("Please add at least one category first.");
      return;
    }

    if (
      !service.service_name.trim() ||
      !service.category ||
      !service.price ||
      !service.description.trim() ||
      !service.image
    ) {
      alert("Please fill all required fields.");
      return;
    }

    setLoading(true);

    const formData = new FormData();

    formData.append("service_name", service.service_name);
    formData.append("category", service.category);
    formData.append("price", service.price);
    formData.append("description", service.description);
    formData.append("is_active", service.is_active);

    if (service.image) {
      formData.append("image", service.image);
    }

    try {
      await axios.post("http://127.0.0.1:8000/api/services/create/", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Service Added Successfully");

      setService({
        service_name: "",
        category: "",
        price: "",
        description: "",
        image: null,
        is_active: true,
      });

      fetchServices();
    } catch (err) {
      console.log(err.response?.data || err);
      alert("Unable to Save Service");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body p-5">
          <h2 className="fw-bold text-center mb-4">Service Management</h2>

          <form onSubmit={saveService}>
            <div className="row">
              <div className="col-md-8 mb-4">
                <label className="form-label fw-bold">Add New Category</label>

                <input
                  type="text"
                  className="form-control"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Example : Hair, Facial, Dental..."
                />
              </div>

              <div className="col-md-4 d-grid mb-4">
                <label className="form-label text-white">.</label>

                <button
                  type="button"
                  className="btn btn-success"
                  onClick={addCategory}
                >
                  + Add Category
                </button>
              </div>

              <div className="col-md-6 mb-4">
                <label className="form-label fw-bold">Service Name</label>

                <input
                  type="text"
                  className="form-control"
                  name="service_name"
                  value={service.service_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-4">
                <label className="form-label fw-bold">Category</label>

                <select
                  className="form-select"
                  name="category"
                  value={service.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>

                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.category_name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-6 mb-4">
                <label className="form-label fw-bold">Price (₹)</label>

                <input
                  type="number"
                  className="form-control"
                  name="price"
                  value={service.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12 mb-4">
                <label className="form-label fw-bold">Description</label>

                <textarea
                  rows="4"
                  className="form-control"
                  name="description"
                  value={service.description}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-4">
                <label className="form-label fw-bold">Service Image</label>

                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={handleImage}
                  required
                />
              </div>

              <div className="col-md-6 mb-4 d-flex align-items-center">
                <div className="form-check mt-4">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="is_active"
                    checked={service.is_active}
                    onChange={handleChange}
                  />

                  <label className="form-check-label fw-bold ms-2">
                    Active Service
                  </label>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button
                className="btn btn-primary btn-lg px-5"
                disabled={
                  loading ||
                  !service.service_name.trim() ||
                  !service.category ||
                  !service.price ||
                  !service.description.trim() ||
                  !service.image
                }
              >
                {loading ? "Saving..." : "Save Service"}
              </button>
            </div>
          </form>

          <hr className="my-5" />

          <h3 className="fw-bold mb-4">My Services</h3>

          <div className="row">
            {services.length === 0 ? (
              <div className="text-center text-muted">
                No Services Added Yet
              </div>
            ) : (
              services.map((item) => (
                <div className="col-lg-4 col-md-6 mb-4" key={item.id}>
                  <div className="card h-100 shadow-sm border-0">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.service_name}
                        className="card-img-top"
                        style={{
                          height: "220px",
                          objectFit: "cover",
                        }}
                      />
                    )}

                    <div className="card-body">
                      <h5 className="fw-bold">{item.service_name}</h5>

                      <p className="text-primary fw-bold">
                        {item.category_name}
                      </p>

                      <p>{item.description}</p>

                      <h6>₹ {item.price}</h6>

                      <br />

                      <span
                        className={`badge mt-2 ${
                          item.is_active ? "bg-success" : "bg-danger"
                        }`}
                      >
                        {item.is_active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
