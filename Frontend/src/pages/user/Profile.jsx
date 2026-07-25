import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { paymentService } from "../../services/paymentService";
import { userService } from "../../services/userService";

function Profile() {
  const [profile, setProfile] = useState({ name: "Ava Johnson", email: "ava@example.com", phone: "+1 555 0123" });
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileData, paymentData] = await Promise.all([userService.getProfile(), paymentService.getPayments()]);
        setProfile(profileData || profile);
        setPayments(Array.isArray(paymentData) ? paymentData : paymentData.payments || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCheckout = async () => {
    try {
      await paymentService.createPayment({ amount: 470, method: "Card ending in 4242", status: "Paid" });
      setPaymentSuccess(true);
      const paymentData = await paymentService.getPayments();
      setPayments(Array.isArray(paymentData) ? paymentData : paymentData.payments || []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="py-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="section-title mb-1">Your profile</h2>
          <p className="text-muted">Manage your account, bookings, and payment history in one place.</p>
        </div>
        <Link className="btn btn-outline-primary rounded-pill" to="/profile/edit">
          Edit Profile
        </Link>
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm p-4">
            <h4 className="fw-semibold mb-3">Account details</h4>
            {loading ? (
              <p className="text-muted">Loading profile...</p>
            ) : (
              <>
                <div className="mb-3">
                  <div className="text-muted small">Full name</div>
                  <div className="fw-semibold">{profile.name}</div>
                </div>
                <div className="mb-3">
                  <div className="text-muted small">Email</div>
                  <div className="fw-semibold">{profile.email}</div>
                </div>
                <div className="mb-3">
                  <div className="text-muted small">Phone</div>
                  <div className="fw-semibold">{profile.phone}</div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card border-0 shadow-sm p-4">
            <h4 className="fw-semibold mb-3">Payment summary</h4>
            <div className="d-flex justify-content-between text-muted mb-2">
              <span>StayEase Premium Suite</span>
              <span>$420</span>
            </div>
            <div className="d-flex justify-content-between text-muted mb-2">
              <span>Service fee</span>
              <span>$50</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold fs-5">
              <span>Total</span>
              <span>$470</span>
            </div>
            <button className="btn btn-primary rounded-pill mt-4" onClick={handleCheckout}>
              Pay Now
            </button>
            {paymentSuccess ? (
              <div className="alert alert-success mt-3 mb-0">Payment successful. Your booking is confirmed.</div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm p-4 mt-4">
        <h4 className="fw-semibold mb-3">Payment history</h4>
        {loading ? (
          <p className="text-muted">Loading payments...</p>
        ) : payments.length === 0 ? (
          <p className="text-muted mb-0">No payments yet.</p>
        ) : (
          <div className="d-flex flex-column gap-2">
            {payments.map((payment, index) => (
              <div className="border rounded-3 p-3" key={payment.id || index}>
                <div className="d-flex justify-content-between">
                  <span className="fw-semibold">{payment.method || "Card"}</span>
                  <span className="text-success">{payment.status || "Paid"}</span>
                </div>
                <div className="text-muted small mt-1">${payment.amount || 470}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;