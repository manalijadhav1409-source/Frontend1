function Footer() {
  return (
    <footer className="premium-footer mt-5">
      <div className="container py-5">
        <div className="row g-4 align-items-start">
          <div className="col-lg-4">
            <h5 className="fw-bold mb-3">StayEase</h5>
            <p className="mb-0 text-muted">
              Curated stays, seamless booking, and unforgettable escapes crafted for modern travelers.
            </p>
          </div>
          <div className="col-lg-2 col-md-4">
            <h6 className="fw-semibold mb-3">Explore</h6>
            <ul className="list-unstyled footer-links">
              <li>Destinations</li>
              <li>Luxury Stays</li>
              <li>Beach Resorts</li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-4">
            <h6 className="fw-semibold mb-3">Company</h6>
            <ul className="list-unstyled footer-links">
              <li>About</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-4">
            <h6 className="fw-semibold mb-3">Stay Connected</h6>
            <div className="d-flex gap-2 flex-wrap">
              <span className="badge rounded-pill bg-white text-dark px-3 py-2">Instagram</span>
              <span className="badge rounded-pill bg-white text-dark px-3 py-2">X</span>
              <span className="badge rounded-pill bg-white text-dark px-3 py-2">LinkedIn</span>
            </div>
          </div>
        </div>
        <hr className="my-4 border-light" />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center text-muted small">
          <span>© 2026 StayEase. All rights reserved.</span>
          <span>Privacy • Terms • Support</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;