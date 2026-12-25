import React, { useEffect, useState } from "react";
import axios from "axios";

function Categories() {
  const [categoryName, setCategoryName] = useState("");
  const [categories, setCategories] = useState([]);

  const token = localStorage.getItem("access");

  // Load Categories
  const loadCategories = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/services/categories/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCategories(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // Add Category
  const addCategory = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/services/categories/",
        {
          category_name: categoryName,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Category Added Successfully");

      setCategoryName("");

      loadCategories();

    } catch (error) {
      console.log(error);
      alert("Unable to Add Category");
    }
  };

  return (
    <div className="container py-5">

      <div className="card shadow">

        <div className="card-body">

          <h2 className="mb-4">
            Service Categories
          </h2>

          <form onSubmit={addCategory}>

            <div className="row">

              <div className="col-md-9">

                <input
                  type="text"
                  className="form-control"
                  placeholder="Category Name"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  required
                />

              </div>

              <div className="col-md-3">

                <button
                  className="btn btn-primary w-100"
                >
                  Add Category
                </button>

              </div>

            </div>

          </form>

          <hr />

          <table className="table table-bordered">

            <thead>

              <tr>

                <th>ID</th>

                <th>Category</th>

              </tr>

            </thead>

            <tbody>

              {categories.map((cat) => (

                <tr key={cat.id}>

                  <td>{cat.id}</td>

                  <td>{cat.category_name}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Categories;