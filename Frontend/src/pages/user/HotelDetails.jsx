import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { hotelService } from "../../services/hotelService";

function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        setLoading(true);
        const data = await hotelService.getHotelById(id);
        setHotel(data);
      } catch (err) {
        setError("Unable to load this hotel right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchHotel();
  }, [id]);

  if (loading) return <div className="py-5 text-center">Loading hotel details...</div>;
  if (error) return <div className="alert alert-danger py-4">{error}</div>;
  if (!hotel) return null;

  return (
    <div className="py-4">
      <Link className="btn btn-outline-secondary btn-sm rounded-pill mb-4" to="/hotels">
        ← Back to hotels
      </Link>

      <div className="card border-0 shadow-sm overflow-hidden">
        <img
          src={hotel.imageUrl || "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80"}
          alt={hotel.name}
          style={{ height: 320, objectFit: "cover" }}
        />
        <div className="card-body p-4 p-md-5">
          <div className="d-flex flex-column flex-md-row justify-content-between gap-3">
            <div>
              <h2 className="section-title mb-2">{hotel.name}</h2>
              <p className="text-muted mb-0">{hotel.location}</p>
            </div>
            <div className="text-md-end">
              <span className="badge bg-primary-subtle text-primary mb-2">★ {hotel.rating || 4.8}</span>
              <div className="fw-bold fs-4">${hotel.pricePerNight || 180}/night</div>
            </div>
          </div>

          <p className="mt-4 text-muted">{hotel.description}</p>

          <div className="row g-4 mt-2">
            <div className="col-lg-8">
              <h5 className="fw-semibold mb-3">Available rooms</h5>
              <div className="row g-3">
                {(hotel.rooms || []).map((room) => (
                  <div className="col-md-6" key={room.id || room.type}>
                    <div className="border rounded-4 p-3 h-100">
                      <div className="d-flex justify-content-between align-items-start">
                        <h6 className="fw-semibold mb-1">{room.type}</h6>
                        <span className="badge bg-light text-dark">{room.capacity || 2} Guests</span>
                      </div>
                      <p className="text-muted small mb-2">{room.bedType || "King Bed"}</p>
                      <div className="fw-bold">${room.price || 220}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-4">
              <h5 className="fw-semibold mb-3">Amenities</h5>
              <ul className="list-unstyled">
                {(hotel.amenities || ["Free WiFi", "Pool", "Spa", "Breakfast"]).map((item) => (
                  <li key={item} className="mb-2">• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5">
            <h5 className="fw-semibold mb-3">Guest reviews</h5>
            <div className="row g-3">
              {(hotel.reviews || [
                { id: 1, author: "Mina", comment: "Beautiful property with excellent service and a stunning view." },
                { id: 2, author: "Daniel", comment: "The rooms were spotless and the staff made the stay feel effortless." },
              ]).map((review) => (
                <div className="col-md-6" key={review.id || review.author}>
                  <div className="border rounded-4 p-3">
                    <div className="fw-semibold">{review.author}</div>
                    <p className="text-muted small mb-0 mt-2">{review.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelDetails;