import { Link } from "react-router-dom";

function HotelCard({ hotel }) {
  return (
    <div className="card h-100 border-0 shadow-sm feature-card overflow-hidden">
      <img
        src={hotel.imageUrl || "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80"}
        alt={hotel.name}
        className="card-img-top"
        style={{ height: 220, objectFit: "cover" }}
      />
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <div>
            <h5 className="fw-semibold mb-1">{hotel.name}</h5>
            <p className="text-muted small mb-0">{hotel.location}</p>
          </div>
          <span className="badge bg-primary-subtle text-primary">★ {hotel.rating || 4.8}</span>
        </div>
        <p className="text-muted mt-3 mb-3">{hotel.description}</p>
        <div className="d-flex justify-content-between align-items-center">
          <span className="fw-bold text-dark">${hotel.pricePerNight || 180}/night</span>
          <Link className="btn btn-outline-primary btn-sm rounded-pill" to={`/hotel/${hotel.id}`}>
            View Stay
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HotelCard;