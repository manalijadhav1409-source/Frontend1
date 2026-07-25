import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [validated, setValidated] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    setValidated(true);

    if (!formEl.checkValidity() || form.password !== form.confirmPassword) {
      e.stopPropagation();
      return;
    }

    try {
      await register({ name: form.name, email: form.email, password: form.password });
      navigate("/profile");
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed. Please try again.");
    }
  };

  return (
    <div className="row justify-content-center py-5">
      <div className="col-lg-6 col-md-8">
        <div className="card border-0 shadow-sm p-4 p-md-5">
          <h2 className="section-title mb-2">Create your account</h2>
          <p className="text-muted mb-4">Join StayEase to save trips, manage bookings, and unlock exclusive offers.</p>

          {error ? <div className="alert alert-danger">{error}</div> : null}

          <form noValidate className={`needs-validation ${validated ? "was-validated" : ""}`} onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={form.name}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">Please enter your name.</div>
            </div>

            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={form.email}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">Please provide a valid email.</div>
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                value={form.password}
                onChange={handleChange}
                minLength="6"
                required
              />
              <div className="invalid-feedback">Password must be at least 6 characters.</div>
            </div>

            <div className="mb-3">
              <label className="form-label">Confirm password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-control"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">Please confirm your password.</div>
            </div>

            {form.password && form.confirmPassword && form.password !== form.confirmPassword ? (
              <div className="alert alert-warning py-2">Passwords do not match.</div>
            ) : null}

            <button className="btn btn-primary w-100 rounded-pill" type="submit">
              Create Account
            </button>
          </form>

          <p className="text-center text-muted mt-4 mb-0">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;