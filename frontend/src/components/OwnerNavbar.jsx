import React from "react";

function OwnerNavbar() {
  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-4">

      <h4 className="mb-0">
        Business Owner Dashboard
      </h4>

      <div className="d-flex align-items-center">

        <button className="btn btn-light me-3">
          🔔
        </button>

        <img
          src="https://ui-avatars.com/api/?name=Owner"
          alt="owner"
          className="rounded-circle"
          width="45"
        />

      </div>

    </nav>
  );
}

export default OwnerNavbar;