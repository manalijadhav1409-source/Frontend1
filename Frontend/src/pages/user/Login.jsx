import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [validated, setValidated] = useState(false);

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
      await login(form);
      navigate("/profile");
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className="row justify-content-center py-5">
      <div className="col-lg-5 col-md-7">
        <div className="card border-0 shadow-sm p-4 p-md-5">
          <h2 className="section-title mb-2">Welcome back</h2>
          <p className="text-muted mb-4">Sign in to manage your bookings and discover new stays.</p>

          {error ? <div className="alert alert-danger">{error}</div> : null}

          <form noValidate className={`needs-validation ${validated ? "was-validated" : ""}`} onSubmit={handleSubmit}>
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
              <div className="invalid-feedback">Please enter a valid email.</div>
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

            <button className="btn btn-primary w-100 rounded-pill" type="submit">
              Sign In
            </button>
          </form>

          <p className="text-center text-muted mt-4 mb-0">
            New here? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;