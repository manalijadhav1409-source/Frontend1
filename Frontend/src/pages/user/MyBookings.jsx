import { useEffect, useState } from "react";
import Loader from "../../components/Loader";
import { userService } from "../../services/userService";

const statusBadge = {
  Confirmed: "bg-success-subtle text-success",
  Pending: "bg-warning-subtle text-warning",
  Cancelled: "bg-danger-subtle text-danger",
};

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await userService.getBookings();
        setBookings(Array.isArray(data) ? data : data.bookings || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  return (
    <div className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="section-title mb-1">My bookings</h2>
          <p className="text-muted">Track your upcoming stays and reservation status.</p>
        </div>
      </div>

      {loading ? (
        <Loader text="Loading your bookings..." />
      ) : bookings.length === 0 ? (
        <div className="empty-state p-5 text-center">
          <h5 className="fw-semibold">No bookings yet</h5>
          <p className="text-muted mb-0">Start planning your next stay and it will appear here.</p>
        </div>
      ) : (
        <div className="row g-4">
          {bookings.map((booking, index) => (
            <div className="col-lg-6" key={booking.id || index}>
              <div className="card border-0 shadow-sm p-4 h-100">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h5 className="fw-semibold mb-1">{booking.hotelName || "StayEase Suite"}</h5>
                    <p className="text-muted small mb-0">{booking.location || "Luxury escape"}</p>
                  </div>
                  <span className={`badge rounded-pill ${statusBadge[booking.status] || "bg-primary-subtle text-primary"}`}>
                    {booking.status || "Confirmed"}
                  </span>
                </div>

                <div className="row mt-3 g-2 text-muted small">
                  <div className="col-6">
                    <div className="fw-semibold text-dark">Check-in</div>
                    {booking.checkIn || "2026-08-15"}
                  </div>
                  <div className="col-6">
                    <div className="fw-semibold text-dark">Check-out</div>
                    {booking.checkOut || "2026-08-18"}
                  </div>
                  <div className="col-6">
                    <div className="fw-semibold text-dark">Guests</div>
                    {booking.guests || 2}
                  </div>
                  <div className="col-6">
                    <div className="fw-semibold text-dark">Total</div>
                    ${booking.totalPrice || 470}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;