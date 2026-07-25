import { useState } from "react";

function ManageRooms() {
  const [rooms, setRooms] = useState([
    {
      id: 1,
      hotel: "Taj Hotel",
      type: "Deluxe",
      price: 3500,
      capacity: 2,
      status: "Available",
    },
    {
      id: 2,
      hotel: "Novotel",
      type: "Suite",
      price: 5500,
      capacity: 4,
      status: "Booked",
    },
    {
      id: 3,
      hotel: "Marriott",
      type: "Standard",
      price: 2500,
      capacity: 2,
      status: "Available",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredRooms = rooms.filter(
    (room) =>
      room.hotel.toLowerCase().includes(search.toLowerCase()) ||
      room.type.toLowerCase().includes(search.toLowerCase())
  );

  const deleteRoom = (id) => {
    setRooms(rooms.filter((room) => room.id !== id));
  };

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Manage Rooms</h2>

        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#addRoomModal"
        >
          + Add Room
        </button>
      </div>

      <input
        className="form-control mb-3"
        placeholder="Search by hotel or room type..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="table-responsive shadow rounded">
        <table className="table table-hover align-middle mb-0">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Hotel</th>
              <th>Room Type</th>
              <th>Price</th>
              <th>Capacity</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredRooms.map((room) => (
              <tr key={room.id}>
                <td>{room.id}</td>
                <td>{room.hotel}</td>
                <td>{room.type}</td>
                <td>₹ {room.price}</td>
                <td>{room.capacity}</td>

                <td>
                  <span
                    className={`badge ${
                      room.status === "Available"
                        ? "bg-success"
                        : "bg-danger"
                    }`}
                  >
                    {room.status}
                  </span>
                </td>

                <td>
                  <button className="btn btn-warning btn-sm me-2">
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteRoom(room.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredRooms.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center py-4">
                  No Rooms Found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      {/* Add Room Modal */}

      <div
        className="modal fade"
        id="addRoomModal"
        tabIndex="-1"
      >
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">Add Room</h5>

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
                placeholder="Room Type"
              />

              <input
                type="number"
                className="form-control mb-3"
                placeholder="Price"
              />

              <input
                type="number"
                className="form-control mb-3"
                placeholder="Capacity"
              />

              <select className="form-select">
                <option>Available</option>
                <option>Booked</option>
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
                Save Room
              </button>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}

export default ManageRooms;