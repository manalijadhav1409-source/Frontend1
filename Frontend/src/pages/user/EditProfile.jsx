import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { userService } from "../../services/userService";

function EditProfile() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "Ava Johnson", email: "ava@example.com", phone: "+1 555 0123" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await userService.updateProfile(form);
      navigate("/profile");
    } catch (err) {
      setError(err?.response?.data?.message || "Could not update profile.");
    }
  };

  return (
    <div className="py-5">
      <h2 className="section-title mb-2">Edit profile</h2>
      <p className="text-muted mb-4">Update your personal details and contact information.</p>

      {error ? <div className="alert alert-danger">{error}</div> : null}

      <div className="card border-0 shadow-sm p-4 p-md-5">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full name</label>
            <input className="form-control" name="name" value={form.name} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input className="form-control" name="email" type="email" value={form.email} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Phone</label>
            <input className="form-control" name="phone" value={form.phone} onChange={handleChange} />
          </div>
          <button className="btn btn-primary rounded-pill" type="submit">Save Changes</button>
        </form>
      </div>
    </div>
  );
}

export default EditProfile;
