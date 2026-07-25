import { Link } from "react-router-dom";
import SectionHeading from "../../components/SectionHeading";

const featuredHotels = [
  {
    title: "Oceanview Pavilion",
    location: "Santorini, Greece",
    price: "$280/night",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Alpine Retreat",
    location: "Zermatt, Switzerland",
    price: "$320/night",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "City Luxe Suites",
    location: "Tokyo, Japan",
    price: "$240/night",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
  },
];

const destinations = [
  { name: "Dubai", tag: "Luxury stays" },
  { name: "Maldives", tag: "Private villas" },
  { name: "Reykjavik", tag: "Northern lights" },
];

const benefits = [
  {
    title: "Best Price Guarantee",
    description:
      "Flexible rates and exclusive member offers across premium stays.",
  },
  {
    title: "24/7 Concierge",
    description:
      "From airport pickup to last-minute itinerary changes, we've got you covered.",
  },
  {
    title: "Verified Reviews",
    description:
      "Real guest experiences help you book with confidence every time.",
  },
];

const testimonials = [
  {
    quote:
      "Every detail felt effortless. Our trip felt elevated from the first click to the final checkout.",
    author: "Mina & Theo",
  },
  {
    quote:
      "The curated recommendations made our honeymoon unforgettable. We found the perfect stay in days.",
    author: "Sara & Daniel",
  },
];

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}

      <section className="hero-section rounded-4 overflow-hidden position-relative">
        <div className="hero-overlay"></div>

        <div className="container h-100 py-5 position-relative">

          <div className="row align-items-center min-vh-70">

            <div className="col-lg-7 text-white">

              <span className="badge bg-warning text-dark px-3 py-2">
                ⭐ Award Winning Luxury Hotels
              </span>

              <h1 className="display-4 fw-bold mt-4">
                Discover Luxury Hotels Around The World
              </h1>

              <p className="lead text-light mt-3 mb-4">
                Book premium hotels at the best prices with StayEase.
                Enjoy luxury rooms, amazing food and unforgettable experiences.
              </p>

              <div className="card shadow-lg p-4 border-0">

                <div className="row g-3">

                  <div className="col-md-4">
                    <label className="form-label">Destination</label>
                    <input
                      className="form-control"
                      placeholder="Enter City"
                    />
                  </div>

                  <div className="col-md-3">
                    <label className="form-label">Check In</label>
                    <input
                      type="date"
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-3">
                    <label className="form-label">Guests</label>
                    <select className="form-select">
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                    </select>
                  </div>

                  <div className="col-md-2 d-grid">
                    <button className="btn btn-primary mt-4">
                      Search
                    </button>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Statistics */}

      <section className="py-5">

        <div className="container">

          <div className="row text-center">

            <div className="col-md-3">
              <h2 className="fw-bold text-primary">500+</h2>
              <p>Hotels</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold text-success">10K+</h2>
              <p>Happy Guests</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold text-warning">50+</h2>
              <p>Cities</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold text-danger">24/7</h2>
              <p>Support</p>
            </div>

          </div>

        </div>

      </section>
            {/* Featured Hotels */}

      <section className="py-5">
        <SectionHeading
          eyebrow="Featured Hotels"
          title="Handpicked Luxury Hotels"
          description="Explore our best hotels with premium rooms and world-class services."
        />

        <div className="container">
          <div className="row g-4">

            {featuredHotels.map((hotel) => (
              <div className="col-lg-4 col-md-6" key={hotel.title}>

                <div className="card border-0 shadow h-100">

                  <img
                    src={hotel.image}
                    className="card-img-top"
                    alt={hotel.title}
                    style={{ height: "250px", objectFit: "cover" }}
                  />

                  <div className="card-body">

                    <h4>{hotel.title}</h4>

                    <p className="text-muted">
                      📍 {hotel.location}
                    </p>

                    <h5 className="text-primary">
                      {hotel.price}
                    </h5>

                    <Link
                      to="/hotels"
                      className="btn btn-primary mt-2"
                    >
                      Book Now
                    </Link>

                  </div>

                </div>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Popular Destinations */}

      <section className="py-5 bg-light">

        <SectionHeading
          eyebrow="Popular Destinations"
          title="Explore Beautiful Places"
          description="Find hotels in the world's most loved travel destinations."
        />

        <div className="container">

          <div className="row">

            {destinations.map((item) => (
              <div className="col-md-4 mb-4" key={item.name}>

                <div className="card border-0 shadow text-center p-4 h-100">

                  <h4>{item.name}</h4>

                  <p className="text-muted">
                    {item.tag}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Why Choose Us */}

      <section className="py-5">

        <SectionHeading
          eyebrow="Why Choose StayEase"
          title="Luxury Meets Comfort"
          description="Experience premium hospitality with trusted booking."
        />

        <div className="container">

          <div className="row">

            {benefits.map((item) => (
              <div className="col-md-4 mb-4" key={item.title}>

                <div className="card border-0 shadow h-100 p-4">

                  <h4>{item.title}</h4>

                  <p className="text-muted">
                    {item.description}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Testimonials */}

      <section className="py-5 bg-light">

        <SectionHeading
          eyebrow="Guest Reviews"
          title="Loved by Thousands"
          description="What our happy guests say about us."
        />

        <div className="container">

          <div className="row">

            {testimonials.map((item) => (
              <div className="col-lg-6 mb-4" key={item.author}>

                <div className="card border-0 shadow p-4 h-100">

                  <h5>⭐⭐⭐⭐⭐</h5>

                  <p className="fst-italic">
                    "{item.quote}"
                  </p>

                  <h6 className="fw-bold">
                    - {item.author}
                  </h6>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Gallery */}

      <section className="py-5">

        <div className="container">

          <h2 className="text-center fw-bold mb-5">
            Hotel Gallery
          </h2>

          <div className="row g-4">

            <div className="col-md-4">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
                className="img-fluid rounded shadow"
                alt=""
              />
            </div>

            <div className="col-md-4">
              <img
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
                className="img-fluid rounded shadow"
                alt=""
              />
            </div>

            <div className="col-md-4">
              <img
                src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461"
                className="img-fluid rounded shadow"
                alt=""
              />
            </div>

          </div>

        </div>

      </section>

      {/* Call To Action */}

      <section className="bg-primary text-white py-5">

        <div className="container text-center">

          <h2 className="fw-bold">
            Ready For Your Dream Vacation?
          </h2>

          <p className="lead">
            Book your favourite hotel today with StayEase.
          </p>

          <Link
            to="/hotels"
            className="btn btn-light btn-lg mt-3"
          >
            Explore Hotels
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;