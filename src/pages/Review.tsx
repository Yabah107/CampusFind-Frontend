
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Icon from "../components/Icon";
import restaurantImage from "../assets/home/burger-drink.webp";
import { places } from "./searchData";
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
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState("Recent");
  const [businessImageFailed, setBusinessImageFailed] = useState(false);
  const selectedPlace = places.find((place) => String(place.id) === searchParams.get("business"));
  const rating = selectedPlace?.rating ?? "4.8";

  const visibleReviews = selectedPlace
    ? []
    : activeTab === "Top rates"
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
            {selectedPlace ? (
              selectedPlace.image && !businessImageFailed
                ? <img src={selectedPlace.image} alt={selectedPlace.name} onError={() => setBusinessImageFailed(true)} />
                : <div className="review-image-fallback" aria-label={`${selectedPlace.name} image unavailable`}><Icon name="store" size={40} /></div>
            ) : !businessImageFailed ? (
              <img src={restaurantImage} alt="Restaurant interior" onError={() => setBusinessImageFailed(true)} />
            ) : (
              <div className="review-image-fallback" aria-label="Restaurant image unavailable">
                <Icon name="store" size={40} />
              </div>
            )}
          </div>

          <div className="review-business-info">
            <span className="review-category">{selectedPlace?.category.toUpperCase() ?? "RESTAURANT"}</span>
            <h1>{selectedPlace?.name ?? "Campus Food Hub"}</h1>
            <p>{selectedPlace ? `${selectedPlace.location} · ${selectedPlace.price}` : "Legon Campus, University of Ghana"}</p>
            {selectedPlace && <p className="review-description">{selectedPlace.description}</p>}

            <div className="review-business-rating">
              <strong>{rating}</strong>
              <span>{selectedPlace ? "★".repeat(Math.round(Number(rating))) : "★★★★★"}</span>
              {!selectedPlace && <small>Based on 128 reviews</small>}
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
              <p>{selectedPlace ? "Reviews are not available for this listing yet." : "See what other students are saying."}</p>
            </div>
          </div>

          {!selectedPlace && (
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
          )}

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
