import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { bookingService } from "../../services/bookingService";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    checkIn: "",
    checkOut: "",
    guests: "2",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [validated, setValidated] = useState(false);

  const nightlyRate = 220;

  const stayDetails = useMemo(() => {
    if (!form.checkIn || !form.checkOut) return null;

    const start = new Date(form.checkIn);
    const end = new Date(form.checkOut);
    const nights = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)) || 1);
    const guestCount = Number(form.guests) || 2;
    const subtotal = nightlyRate * nights;
    const serviceFee = Math.round(subtotal * 0.12);
    const total = subtotal + serviceFee + guestCount * 25;

    return { nights, subtotal, serviceFee, total, guestCount };
  }, [form.checkIn, form.checkOut, form.guests]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    setValidated(true);

    if (!formEl.checkValidity()) {
      e.stopPropagation();
      return;
    }

    try {
      await bookingService.createBooking({
        hotelId: id,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        guests: Number(form.guests),
      });
      setSuccess("Booking request created successfully.");
      setError("");
      setTimeout(() => navigate("/my-bookings"), 1000);
    } catch (err) {
      setError(err?.response?.data?.message || "Booking failed. Please try again.");
      setSuccess("");
    }
  };

  return (
    <div className="py-5">
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm p-4 p-md-5">
            <h2 className="section-title mb-2">Reserve your stay</h2>
            <p className="text-muted mb-4">Choose your dates, guest count and confirm your trip effortlessly.</p>

            {error ? <div className="alert alert-danger">{error}</div> : null}
            {success ? <div className="alert alert-success">{success}</div> : null}

            <form noValidate className={`needs-validation ${validated ? "was-validated" : ""}`} onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Check-in</label>
                  <input type="date" name="checkIn" className="form-control" value={form.checkIn} onChange={handleChange} required />
                  <div className="invalid-feedback">Please select a check-in date.</div>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Check-out</label>
                  <input type="date" name="checkOut" className="form-control" value={form.checkOut} onChange={handleChange} required />
                  <div className="invalid-feedback">Please select a check-out date.</div>
                </div>
              </div>

              <div className="mt-3">
                <label className="form-label">Guests</label>
                <select className="form-select" name="guests" value={form.guests} onChange={handleChange}>
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                </select>
              </div>

              <button className="btn btn-primary rounded-pill mt-4" type="submit">
                Confirm Booking
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card border-0 shadow-sm p-4">
            <h4 className="fw-semibold mb-3">Booking summary</h4>
            <div className="d-flex justify-content-between text-muted mb-2">
              <span>Nightly rate</span>
              <span>${nightlyRate}</span>
            </div>
            {stayDetails ? (
              <>
                <div className="d-flex justify-content-between text-muted mb-2">
                  <span>{stayDetails.nights} nights</span>
                  <span>${stayDetails.subtotal}</span>
                </div>
                <div className="d-flex justify-content-between text-muted mb-2">
                  <span>Service fee</span>
                  <span>${stayDetails.serviceFee}</span>
                </div>
                <div className="d-flex justify-content-between text-muted mb-2">
                  <span>{stayDetails.guestCount} guests</span>
                  <span>${stayDetails.guestCount * 25}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between fw-bold fs-5">
                  <span>Total</span>
                  <span>${stayDetails.total}</span>
                </div>
              </>
            ) : (
              <p className="text-muted mb-0">Select your stay dates to see the total.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Booking;