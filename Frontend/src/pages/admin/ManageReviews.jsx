import { useState } from "react";

function ManageReviews() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      user: "Rahul Sharma",
      hotel: "Taj Hotel",
      rating: 5,
      comment: "Excellent service and clean rooms.",
    },
    {
      id: 2,
      user: "Priya Patil",
      hotel: "Novotel",
      rating: 4,
      comment: "Nice stay with good food.",
    },
    {
      id: 3,
      user: "Amit Joshi",
      hotel: "Marriott",
      rating: 3,
      comment: "Average experience.",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredReviews = reviews.filter(
    (review) =>
      review.user.toLowerCase().includes(search.toLowerCase()) ||
      review.hotel.toLowerCase().includes(search.toLowerCase())
  );

  const deleteReview = (id) => {
    setReviews(reviews.filter((review) => review.id !== id));
  };

  const stars = (count) => "⭐".repeat(count);

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Manage Reviews</h2>
      </div>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search by user or hotel..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="table-responsive shadow rounded">

        <table className="table table-hover align-middle mb-0">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Hotel</th>
              <th>Rating</th>
              <th>Comment</th>
              <th width="170">Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredReviews.map((review) => (
              <tr key={review.id}>

                <td>{review.id}</td>
                <td>{review.user}</td>
                <td>{review.hotel}</td>
                <td>{stars(review.rating)}</td>
                <td>{review.comment}</td>

                <td>
                  <button className="btn btn-info btn-sm me-2">
                    View
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteReview(review.id)}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}

            {filteredReviews.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-4">
                  No Reviews Found
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ManageReviews;