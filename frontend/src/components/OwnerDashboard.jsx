import React from "react";

function OwnerDashboard() {
  return (
    <>
      <div className="row">

        <div className="col-md-3">
          <div className="card shadow border-0">
            <div className="card-body text-center">
              <h5>Total Services</h5>
              <h2>0</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0">
            <div className="card-body text-center">
              <h5>Appointments</h5>
              <h2>0</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0">
            <div className="card-body text-center">
              <h5>Customers</h5>
              <h2>0</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0">
            <div className="card-body text-center">
              <h5>Revenue</h5>
              <h2>₹0</h2>
            </div>
          </div>
        </div>

      </div>

      <div className="card mt-4 shadow border-0">
        <div className="card-body">
          <h4>Welcome to NexaSlot</h4>

          <p className="text-muted">
            Complete your Business Profile first, then add your services.
          </p>
        </div>
      </div>
    </>
  );
}

export default OwnerDashboard;