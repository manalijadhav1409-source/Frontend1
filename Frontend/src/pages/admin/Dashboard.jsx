import React from "react";
import { Link } from "react-router-dom";

const stats = [
  { title: "Total Hotels", value: 24, color: "primary" },
  { title: "Total Rooms", value: 186, color: "success" },
  { title: "Total Bookings", value: 82, color: "warning" },
  { title: "Total Users", value: 134, color: "danger" },
];

function Dashboard() {
  return (
    <div className="container-fluid py-4">

      <h2 className="fw-bold mb-4">Admin Dashboard</h2>

      {/* Stats */}
      <div className="row">
        {stats.map((item, index) => (
          <div className="col-md-3 mb-4" key={index}>
            <div className={`card border-0 shadow bg-${item.color} text-white`}>
              <div className="card-body">
                <h6>{item.title}</h6>
                <h2>{item.value}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="row mb-4">

        <div className="col-md-4 mb-3">
          <Link
            to="/admin/hotels"
            className="btn btn-primary w-100 py-3 fw-bold shadow"
          >
            🏨 Manage Hotels
          </Link>
        </div>

        <div className="col-md-4 mb-3">
          <Link
            to="/admin/rooms"
            className="btn btn-success w-100 py-3 fw-bold shadow"
          >
            🛏 Manage Rooms
          </Link>
        </div>

        <div className="col-md-4 mb-3">
          <Link
            to="/admin/bookings"
            className="btn btn-warning w-100 py-3 fw-bold shadow"
          >
            📅 Manage Bookings
          </Link>
        </div>

        <div className="col-md-6 mb-3">
          <Link
            to="/admin/users"
            className="btn btn-danger w-100 py-3 fw-bold shadow"
          >
            👥 Manage Users
          </Link>
        </div>

        <div className="col-md-6 mb-3">
          <Link
            to="/admin/reviews"
            className="btn btn-dark w-100 py-3 fw-bold shadow"
          >
            ⭐ Manage Reviews
          </Link>
        </div>

      </div>

      {/* Tables */}
      <div className="row">

        <div className="col-lg-8 mb-4">

          <div className="card shadow border-0">

            <div className="card-header fw-bold">
              Recent Bookings
            </div>

            <div className="card-body">

              <table className="table table-hover">

                <thead>
                  <tr>
                    <th>Guest</th>
                    <th>Hotel</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>Rahul</td>
                    <td>Taj Hotel</td>
                    <td>
                      <span className="badge bg-success">
                        Confirmed
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td>Priya</td>
                    <td>Novotel</td>
                    <td>
                      <span className="badge bg-warning text-dark">
                        Pending
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td>Amit</td>
                    <td>Marriott</td>
                    <td>
                      <span className="badge bg-danger">
                        Cancelled
                      </span>
                    </td>
                  </tr>

                </tbody>

              </table>

            </div>

          </div>

        </div>

        <div className="col-lg-4">

          <div className="card shadow border-0">

            <div className="card-header fw-bold">
              Revenue
            </div>

            <div className="card-body text-center">

              <h1 className="text-success">
                ₹2,45,000
              </h1>

              <p className="text-muted">
                This Month
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;