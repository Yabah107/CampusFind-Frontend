
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Review.css";

const reviews = [
  {
    id: 1,
    name: "Ama Mensah",
    department: "Computer Science",
    rating: 5,
    date: "December 18, 2026",
    comment:
      "Amazing experience! The food was delicious, the service was excellent and the prices were reasonable. Definitely visiting again.",
    likes: 12,
  },
  {
    id: 2,
    name: "Kwame Owusu",
    department: "Information Technology",
    rating: 4,
    date: "December 15, 2026",
    comment:
      "A really nice place to hang out with friends. Great atmosphere and friendly staff.",
    likes: 8,
  },
  {
    id: 3,
    name: "Abigail Asante",
    department: "Business Administration",
    rating: 5,
    date: "December 10, 2026",
    comment:
      "One of my favourite places on campus. Good value for money and a lovely experience.",
    likes: 15,
  },
];

function Review() {
  const [activeTab, setActiveTab] = useState("Recent");

  const visibleReviews =
    activeTab === "Top rates"
      ? [...reviews].sort((a, b) => b.rating - a.rating)
      : reviews;

  return (
    <main className="review-page">
      <header className="review-header">
        <Link to="/" className="review-logo">
          Campus<span>Find</span>
        </Link>

        <nav className="review-nav">
          <Link to="/">Home</Link>
          <Link to="/search">Explore</Link>
          <Link to="/compare">Compare</Link>
          <Link to="/favorites">Favorites</Link>
        </nav>

        <button className="review-profile">P</button>
      </header>

      <section className="review-container">
        <Link to="/search" className="review-back">
          ← Back to search
        </Link>

        <div className="review-business">
          <div className="review-business-image">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800"
              alt="Restaurant interior"
            />
          </div>

          <div className="review-business-info">
            <span className="review-category">RESTAURANT</span>
            <h1>Campus Food Hub</h1>
            <p>Legon Campus, University of Ghana</p>

            <div className="review-business-rating">
              <strong>4.8</strong>
              <span>★★★★★</span>
              <small>Based on 128 reviews</small>
            </div>

            <button className="write-review-button"
              onClick={() => alert("Review submission will be connected next.")}>
              Write a review
            </button>
          </div>
        </div>

        <section className="review-list-section">
          <div className="review-list-heading">
            <div>
              <h2>Reviews</h2>
              <p>See what other students are saying.</p>
            </div>
          </div>

          <div className="review-tabs">
            {["Top rates", "With photos", "Recent"].map((tab) => (
              <button
                key={tab}
                className={activeTab === tab ? "selected" : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="review-list">
            {visibleReviews.map((review) => (
              <article className="review-card" key={review.id}>
                <div className="review-user">
                  <div className="review-avatar">
                    {review.name.charAt(0)}
                  </div>

                  <div>
                    <h3>{review.name}</h3>
                    <p>{review.department}</p>
                  </div>

                  <time>{review.date}</time>
                </div>

                <div className="review-stars">
                  {"★".repeat(review.rating)}
                  <span>{"★".repeat(5 - review.rating)}</span>
                </div>

                <p className="review-comment">{review.comment}</p>

                <div className="review-actions">
                  <button
                    onClick={(event) => {
                      event.currentTarget.classList.toggle("liked");
                    }}
                  >
                    ♡ Helpful ({review.likes})
                  </button>
                  <button>Reply</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

export default Review;
