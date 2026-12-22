
import { Link, useSearchParams } from "react-router-dom";
import { useState } from "react";
import "./Search.css";

const places = [
  {
    id: 1,
    name: "Creamy Corner",
    category: "Ice Cream",
    location: "Legon Campus",
    price: "GH₵ 25",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
  },
  {
    id: 2,
    name: "Sweet Treats",
    category: "Desserts",
    location: "Pentagon Hostel",
    price: "GH₵ 20",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=600",
  },
  {
    id: 3,
    name: "Chill Spot",
    category: "Ice Cream",
    location: "Commonwealth Hall",
    price: "GH₵ 30",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=600",
  },
];

function Search() {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") ?? "Ice cream");
  const [sortBy, setSortBy] = useState("popular");

  const filteredPlaces = places
    .filter((place) =>
      `${place.name} ${place.category} ${place.location}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortBy === "price"
        ? Number(a.price.replace(/[^\d.]/g, "")) -
          Number(b.price.replace(/[^\d.]/g, ""))
        : Number(b.rating) - Number(a.rating)
    );

  return (
    <main className="search-page">
      <header className="search-header">
        <Link to="/" className="search-logo">
          Campus<span>Find</span>
        </Link>

        <nav className="search-nav">
          <Link to="/">Home</Link>
          <Link to="/search" className="active">Explore</Link>
          <Link to="/compare">Compare</Link>
          <Link to="/favorites">Favorites</Link>
        </nav>

        <button className="search-profile">P</button>
      </header>

      <section className="search-content">
        <div className="search-intro">
          <p className="search-eyebrow">DISCOVER YOUR CAMPUS</p>
          <h1>Find what you're looking for.</h1>
          <p>Explore places, products and services around your campus.</p>
        </div>

        <div className="search-bar">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search places, products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button onClick={() => setSearchTerm(searchTerm.trim())}>
            Search
          </button>
        </div>

        <div className="search-results-heading">
          <div>
            <h2>Search Results</h2>
            <p>{filteredPlaces.length} results found</p>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort results"
          >
            <option value="popular">Most popular</option>
            <option value="price">Lowest price</option>
          </select>
        </div>

        <div className="search-grid">
          {filteredPlaces.map((place) => (
            <article className="search-card" key={place.id}>
              <img src={place.image} alt={place.name} />

              <div className="search-card-body">
                <div className="search-card-top">
                  <span>{place.category}</span>
                  <span>★ {place.rating}</span>
                </div>

                <h3>{place.name}</h3>
                <p className="search-location">⌖ {place.location}</p>

                <div className="search-card-bottom">
                  <strong>{place.price}</strong>
                  <Link to="/review">View details →</Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredPlaces.length === 0 && (
          <div className="search-empty">
            <h3>No results found</h3>
            <p>Try searching for something else.</p>
          </div>
        )}
      </section>
    </main>
  );
}

export default Search;
