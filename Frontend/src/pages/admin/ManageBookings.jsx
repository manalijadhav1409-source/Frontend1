import { useState } from "react";

function ManageBookings() {
  const [bookings, setBookings] = useState([
    {
      id: 101,
      guest: "Rahul Sharma",
      hotel: "Taj Hotel",
      room: "Deluxe",
      checkIn: "25 Jul 2026",
      checkOut: "28 Jul 2026",
      amount: 10500,
      status: "Pending",
    },
    {
      id: 102,
      guest: "Priya Patil",
      hotel: "Novotel",
      room: "Suite",
      checkIn: "27 Jul 2026",
      checkOut: "30 Jul 2026",
      amount: 16500,
      status: "Confirmed",
    },
    {
      id: 103,
      guest: "Amit Joshi",
      hotel: "Marriott",
      room: "Standard",
      checkIn: "01 Aug 2026",
      checkOut: "03 Aug 2026",
      amount: 5000,
      status: "Cancelled",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredBookings = bookings.filter(
    (booking) =>
      booking.guest.toLowerCase().includes(search.toLowerCase()) ||
      booking.hotel.toLowerCase().includes(search.toLowerCase())
  );

  const updateStatus = (id, status) => {
    setBookings(
      bookings.map((booking) =>
        booking.id === id ? { ...booking, status } : booking
      )
    );
  };

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Manage Bookings</h2>
      </div>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search by guest or hotel..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="table-responsive shadow rounded">

        <table className="table table-hover align-middle mb-0">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Guest</th>
              <th>Hotel</th>
              <th>Room</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Amount</th>
              <th>Status</th>
              <th width="220">Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredBookings.map((booking) => (
              <tr key={booking.id}>

                <td>{booking.id}</td>
                <td>{booking.guest}</td>
                <td>{booking.hotel}</td>
                <td>{booking.room}</td>
                <td>{booking.checkIn}</td>
                <td>{booking.checkOut}</td>
                <td>₹ {booking.amount}</td>

                <td>
                  <span
                    className={`badge ${
                      booking.status === "Confirmed"
                        ? "bg-success"
                        : booking.status === "Pending"
                        ? "bg-warning text-dark"
                        : "bg-danger"
                    }`}
                  >
                    {booking.status}
                  </span>
                </td>

                <td>
                  <button
                    className="btn btn-success btn-sm me-2"
                    onClick={() =>
                      updateStatus(booking.id, "Confirmed")
                    }
                  >
                    Confirm
                  </button>

                  <button
                    className="btn btn-danger btn-sm me-2"
                    onClick={() =>
                      updateStatus(booking.id, "Cancelled")
                    }
                  >
                    Cancel
                  </button>

                  <button className="btn btn-primary btn-sm">
                    View
                  </button>
                </td>

              </tr>
            ))}

            {filteredBookings.length === 0 && (
              <tr>
                <td colSpan="9" className="text-center py-4">
                  No Bookings Found
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ManageBookings;