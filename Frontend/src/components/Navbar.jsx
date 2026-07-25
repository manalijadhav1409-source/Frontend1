import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FaHome,
  FaHotel,
  FaUserCircle,
  FaUser,
  FaCalendarAlt,
  FaSignOutAlt,
  FaSignInAlt,
  FaUserPlus,
  FaTachometerAlt,
} from "react-icons/fa";

const navLinks = [
  {
    to: "/",
    label: "Home",
    icon: <FaHome />,
  },
  {
    to: "/hotels",
    label: "Hotels",
    icon: <FaHotel />,
  },
];

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark premium-navbar sticky-top shadow">
      <div className="container">

        {/* Logo */}

        <NavLink
          className="navbar-brand d-flex align-items-center gap-2"
          to="/"
        >
          <div
            className="brand-mark d-flex align-items-center justify-content-center"
            style={{
              width: 45,
              height: 45,
              borderRadius: "50%",
              background:
                "linear-gradient(135deg,#0d6efd,#6610f2)",
              color: "#fff",
              fontSize: 20,
            }}
          >
            <FaHotel />
          </div>

          <div className="d-flex flex-column">

            <span
              className="brand-title fw-bold"
              style={{ fontSize: "1.3rem" }}
            >
              StayEase
            </span>

            <small
              className="brand-subtitle text-light"
              style={{ fontSize: ".75rem" }}
            >
              Luxury Hotel Booking
            </small>

          </div>
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarContent"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">

            {navLinks.map((item) => (
              <li
                className="nav-item"
                key={item.to}
              >
                <NavLink
                  className="nav-link nav-custom"
                  to={item.to}
                >
                  <span className="me-2">
                    {item.icon}
                  </span>

                  {item.label}
                </NavLink>
              </li>
            ))}
{user?.role === "ADMIN" && (
  <li className="nav-item ms-lg-2">
    <NavLink
      className="btn btn-warning rounded-pill px-3 fw-semibold text-dark"
      to="/admin/dashboard"
    >
      <FaTachometerAlt className="me-2" />
      Admin Dashboard
    </NavLink>
  </li>
)}

            {user ? (
              <li className="nav-item dropdown">

                <button
                  className="btn nav-link dropdown-toggle d-flex align-items-center border-0 bg-transparent text-white"
                  data-bs-toggle="dropdown"
                  type="button"
                >
                  <FaUserCircle
                    size={24}
                    className="me-2"
                  />

                  {user.name}
                </button>

                <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 rounded-4">

                  <li>
                    <NavLink
                      className="dropdown-item"
                      to="/profile"
                    >
                      <FaUser className="me-2" />
                      My Profile
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      className="dropdown-item"
                      to="/my-bookings"
                    >
                      <FaCalendarAlt className="me-2" />
                      My Bookings
                    </NavLink>
                  </li>

                  <li>
                    <hr className="dropdown-divider" />
                  </li>

                  <li>

                    <button
                      className="dropdown-item text-danger"
                      onClick={logout}
                    >
                      <FaSignOutAlt className="me-2" />
                      Logout
                    </button>

                  </li>

                </ul>

              </li>
            ) : (
              <>
                <li className="nav-item">

                  <NavLink
                    className="nav-link nav-custom"
                    to="/login"
                  >
                    <FaSignInAlt className="me-2" />
                    Login
                  </NavLink>

                </li>

                <li className="nav-item ms-lg-3 mt-2 mt-lg-0">

                  <NavLink
                    className="btn btn-primary rounded-pill px-4 fw-semibold shadow"
                    to="/register"
                  >
                    <FaUserPlus className="me-2" />
                    Register
                  </NavLink>

                </li>
              </>
            )}

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;