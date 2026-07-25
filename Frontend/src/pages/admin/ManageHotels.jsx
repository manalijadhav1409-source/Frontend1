import { useState } from "react";

function ManageHotels() {
  const [hotels, setHotels] = useState([
    {
      id: 1,
      name: "Taj Hotel",
      city: "Mumbai",
      rating: "5 Star",
      status: "Active",
    },
    {
      id: 2,
      name: "Novotel",
      city: "Pune",
      rating: "4 Star",
      status: "Active",
    },
    {
      id: 3,
      name: "Marriott",
      city: "Delhi",
      rating: "5 Star",
      status: "Inactive",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredHotels = hotels.filter(
    (hotel) =>
      hotel.name.toLowerCase().includes(search.toLowerCase()) ||
      hotel.city.toLowerCase().includes(search.toLowerCase())
  );

  const deleteHotel = (id) => {
    setHotels(hotels.filter((hotel) => hotel.id !== id));
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Manage Hotels</h2>

        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#addHotelModal"
        >
          + Add Hotel
        </button>
      </div>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search hotel by name or city..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="table-responsive shadow rounded">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Hotel</th>
              <th>City</th>
              <th>Rating</th>
              <th>Status</th>
              <th width="180">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredHotels.map((hotel) => (
              <tr key={hotel.id}>
                <td>{hotel.id}</td>
                <td>{hotel.name}</td>
                <td>{hotel.city}</td>
                <td>{hotel.rating}</td>
                <td>
                  <span
                    className={`badge ${
                      hotel.status === "Active"
                        ? "bg-success"
                        : "bg-danger"
                    }`}
                  >
                    {hotel.status}
                  </span>
                </td>

                <td>
                  <button className="btn btn-warning btn-sm me-2">
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteHotel(hotel.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredHotels.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-4">
                  No hotels found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Hotel Modal */}
      <div
        className="modal fade"
        id="addHotelModal"
        tabIndex="-1"
      >
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">Add Hotel</h5>

              <button
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <input
                className="form-control mb-3"
                placeholder="Hotel Name"
              />

              <input
                className="form-control mb-3"
                placeholder="City"
              />

              <input
                className="form-control mb-3"
                placeholder="Rating"
              />

              <select className="form-select">
                <option>Active</option>
                <option>Inactive</option>
              </select>

            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>

              <button className="btn btn-primary">
                Save Hotel
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ManageHotels;