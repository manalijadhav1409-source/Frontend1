import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../../components/Loader";
import HotelCard from "../../components/HotelCard";
import { hotelService } from "../../services/hotelService";

function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [filterCity, setFilterCity] = useState("All");
  const [sortBy, setSortBy] = useState("name");

  const [priceRange, setPriceRange] = useState("All");
  const [ratingFilter, setRatingFilter] = useState("All");

  const [page, setPage] = useState(1);

  const perPage = 6;

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setLoading(true);

        const data = await hotelService.getHotels();

        setHotels(
          Array.isArray(data)
            ? data
            : data.content || []
        );
      } catch (err) {
        setError("Unable to load hotels.");
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  const cities = useMemo(() => {
    return [
      "All",
      ...new Set(
        hotels
          .map((hotel) => hotel.location)
          .filter(Boolean)
      ),
    ];
  }, [hotels]);

  const filteredHotels = useMemo(() => {

    let result = [...hotels];

    if (search) {
      result = result.filter((hotel) =>
        hotel.name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||

        hotel.location
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||

        hotel.description
          ?.toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (filterCity !== "All") {
      result = result.filter(
        (hotel) => hotel.location === filterCity
      );
    }

    if (priceRange !== "All") {

      result = result.filter((hotel) => {

        const price = hotel.pricePerNight || 0;

        switch (priceRange) {

          case "0-3000":
            return price <= 3000;

          case "3000-5000":
            return price > 3000 && price <= 5000;

          case "5000+":
            return price > 5000;

          default:
            return true;
        }

      });

    }

    if (ratingFilter !== "All") {

      result = result.filter(
        (hotel) =>
          (hotel.rating || 0) >=
          Number(ratingFilter)
      );

    }

    result.sort((a, b) => {

      if (sortBy === "price") {
        return (
          (a.pricePerNight || 0) -
          (b.pricePerNight || 0)
        );
      }

      if (sortBy === "rating") {
        return (
          (b.rating || 0) -
          (a.rating || 0)
        );
      }

      return (a.name || "").localeCompare(
        b.name || ""
      );

    });

    return result;

  }, [
    hotels,
    search,
    filterCity,
    sortBy,
    ratingFilter,
    priceRange,
  ]);

  useEffect(() => {
    setPage(1);
  }, [
    search,
    filterCity,
    sortBy,
    ratingFilter,
    priceRange,
  ]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredHotels.length / perPage)
  );

  const safePage = Math.min(page, pageCount);

  const pagedHotels = filteredHotels.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  return (
        <div className="container py-5">

      <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center mb-4">

        <div>
          <h2 className="fw-bold display-6">
            Explore Luxury Hotels
          </h2>

          <p className="text-muted">
            Find the perfect stay with premium facilities,
            affordable prices and excellent ratings.
          </p>

          <span className="badge bg-success fs-6 mt-2">
            {filteredHotels.length} Hotels Available
          </span>

        </div>

      </div>

      {/* Search & Filters */}

      <div className="card shadow border-0 mb-4">

        <div className="card-body">

          <div className="row g-3">

            <div className="col-lg-3">

              <label className="form-label">
                Search
              </label>

              <input
                className="form-control"
                placeholder="Search hotel..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </div>

            <div className="col-lg-2">

              <label className="form-label">
                City
              </label>

              <select
                className="form-select"
                value={filterCity}
                onChange={(e) =>
                  setFilterCity(e.target.value)
                }
              >

                {cities.map((city) => (

                  <option
                    key={city}
                    value={city}
                  >
                    {city}
                  </option>

                ))}

              </select>

            </div>

            <div className="col-lg-2">

              <label className="form-label">
                Price
              </label>

              <select
                className="form-select"
                value={priceRange}
                onChange={(e) =>
                  setPriceRange(e.target.value)
                }
              >

                <option value="All">
                  All
                </option>

                <option value="0-3000">
                  Under ₹3000
                </option>

                <option value="3000-5000">
                  ₹3000 - ₹5000
                </option>

                <option value="5000+">
                  Above ₹5000
                </option>

              </select>

            </div>

            <div className="col-lg-2">

              <label className="form-label">
                Rating
              </label>

              <select
                className="form-select"
                value={ratingFilter}
                onChange={(e) =>
                  setRatingFilter(e.target.value)
                }
              >

                <option value="All">
                  All
                </option>

                <option value="5">
                  5 ★
                </option>

                <option value="4">
                  4 ★ & Above
                </option>

                <option value="3">
                  3 ★ & Above
                </option>

              </select>

            </div>

            <div className="col-lg-2">

              <label className="form-label">
                Sort
              </label>

              <select
                className="form-select"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value)
                }
              >

                <option value="name">
                  Name
                </option>

                <option value="price">
                  Price
                </option>

                <option value="rating">
                  Rating
                </option>

              </select>

            </div>

            <div className="col-lg-1 d-grid">

              <button
                className="btn btn-outline-primary mt-4"
                onClick={() => {

                  setSearch("");

                  setFilterCity("All");

                  setPriceRange("All");

                  setRatingFilter("All");

                  setSortBy("name");

                }}
              >

                Reset

              </button>

            </div>

          </div>

        </div>

      </div>

      <div className="alert alert-info">

        <b>Applied Filters :</b>

        City :
        <b> {filterCity}</b>

        &nbsp; | &nbsp;

        Price :
        <b> {priceRange}</b>

        &nbsp; | &nbsp;

        Rating :
        <b> {ratingFilter}</b>

      </div>

      {loading ? (

        <Loader text="Loading Hotels..." />

      ) : error ? (

        <div className="alert alert-danger">
          {error}
        </div>

      ) : filteredHotels.length === 0 ? (

        <div className="alert alert-warning">
          No Hotels Found
        </div>

      ) : (

        <>
                  <div className="row g-4">

            {pagedHotels.map((hotel) => (

              <div
                className="col-lg-4 col-md-6"
                key={hotel.id}
              >

                <div className="card border-0 shadow h-100">

                  <img
                    src={
                      hotel.imageUrl ||
                      hotel.image ||
                      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80"
                    }
                    className="card-img-top"
                    alt={hotel.name}
                    style={{
                      height: "230px",
                      objectFit: "cover",
                    }}
                  />

                  <div className="card-body">

                    <h4 className="fw-bold">
                      {hotel.name}
                    </h4>

                    <p className="text-muted mb-2">
                      📍 {hotel.location}
                    </p>

                    <p className="text-warning mb-2">
                      ⭐ {hotel.rating || 4.5}
                    </p>

                    <h5 className="text-primary fw-bold mb-3">
                      ₹ {hotel.pricePerNight}/Night
                    </h5>

                    <div className="d-grid gap-2">

                      <Link
                        to={`/hotels/${hotel.id}`}
                        className="btn btn-outline-primary"
                      >
                        View Details
                      </Link>

                      <Link
                        to={`/booking/${hotel.id}`}
                        className="btn btn-primary"
                      >
                        Book Now
                      </Link>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

          <div className="text-center mt-4">

            <h6>

              Showing

              <b> {pagedHotels.length} </b>

              of

              <b> {filteredHotels.length} </b>

              Hotels

            </h6>

          </div>

          <nav className="mt-4">

            <ul className="pagination justify-content-center">

              <li
                className={`page-item ${
                  safePage === 1
                    ? "disabled"
                    : ""
                }`}
              >

                <button
                  className="page-link"
                  onClick={() =>
                    setPage((prev) => prev - 1)
                  }
                >
                  Previous
                </button>

              </li>

              {Array.from(
                { length: pageCount },
                (_, index) => (

                  <li
                    key={index + 1}
                    className={`page-item ${
                      safePage === index + 1
                        ? "active"
                        : ""
                    }`}
                  >

                    <button
                      className="page-link"
                      onClick={() =>
                        setPage(index + 1)
                      }
                    >
                      {index + 1}
                    </button>

                  </li>

                )
              )}

              <li
                className={`page-item ${
                  safePage === pageCount
                    ? "disabled"
                    : ""
                }`}
              >

                <button
                  className="page-link"
                  onClick={() =>
                    setPage((prev) => prev + 1)
                  }
                >
                  Next
                </button>

              </li>

            </ul>

          </nav>

        </>

      )}

    </div>

  );
}

export default Hotels;