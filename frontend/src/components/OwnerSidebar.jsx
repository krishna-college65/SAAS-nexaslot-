import React from "react";
import { Link } from "react-router-dom";

function OwnerSidebar() {
  return (
    <div
      className="bg-dark text-white p-3"
      style={{ width: "250px", minHeight: "100vh" }}
    >
      <h3 className="text-center mb-4">NexaSlot</h3>

      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/OwnerDashboard">
            🏠 Dashboard
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/BusinessProfile">
            🏢 Business Profile
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/owner/services">
            🛠️ Services
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/owner/availability">
            📅 Availability
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/owner/appointments">
            📖 Appointments
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/Customers">
            👥 Customers
          </Link>
        </li>
        {/* <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/Availability">
            📅 Availability
          </Link>
        </li> */}
        <li className="nav-item mt-5">
          <Link className="nav-link text-danger" to="/OwnerLogin">
            🚪 Logout
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default OwnerSidebar;
