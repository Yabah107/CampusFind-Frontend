import { useEffect, useMemo, useState, type FormEvent } from "react"
import { Link, useSearchParams } from "react-router-dom"
import Icon from "../components/Icon"
import Navbar from "../components/Navbar"
import { places, type Place } from "./searchData"
import "./Search.css"

function SearchResultCard({ place }: { place: Place }) {
  const [imageFailed, setImageFailed] = useState(false)
  const [showDescription, setShowDescription] = useState(false)

  return (
    <article
      className="search-card"
      role="button"
      tabIndex={0}
      aria-expanded={showDescription}
      onClick={() => setShowDescription((current) => !current)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          setShowDescription((current) => !current)
        }
      }}
    >
      <div className="search-card-image">
        {place.image && !imageFailed ? (
          <img
            src={place.image}
            alt={place.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="search-image-fallback" aria-label={`${place.name} image unavailable`}>
            <Icon name="store" size={36} />
          </div>
        )}
        <span className="search-category">{place.category}</span>
      </div>

      <div className="search-card-body">
        <div className="search-card-title">
          <h3>{place.name}</h3>
          <span className="search-rating" aria-label={`${place.rating} out of 5`}>
            <Icon name="star" size={15} />
            {place.rating}
          </span>
        </div>
        <p className="search-location">
          <span aria-hidden="true">⌖</span>
          {place.location}
        </p>
        {showDescription && <p className="search-description">{place.description}</p>}
        <div className="search-card-bottom">
          <strong>{place.price}</strong>
          <Link
            to={`/review?business=${place.id}`}
            aria-label={`View details for ${place.name}`}
            onClick={(event) => event.stopPropagation()}
          >
            View details
            <Icon name="right" size={16} />
          </Link>
        </div>
      </div>
    </article>
  )
}

function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") ?? "Ice cream")
  const [sortBy, setSortBy] = useState("rating")

  useEffect(() => {
    const query = searchParams.get("q")
    if (query !== null) setSearchTerm(query)
  }, [searchParams])

  const filteredPlaces = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    return places
      .filter((place) =>
        `${place.name} ${place.category} ${place.location}`.toLowerCase().includes(query)
      )
      .sort((first, second) =>
        sortBy === "price"
          ? Number(first.price.replace(/[^\d.]/g, "")) - Number(second.price.replace(/[^\d.]/g, ""))
          : Number(second.rating) - Number(first.rating)
      )
  }, [searchTerm, sortBy])

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const query = searchTerm.trim()
    setSearchTerm(query)
    setSearchParams(query ? { q: query } : {}, { replace: true })
  }

  return (
    <main className="search-page">
      <Navbar userName="Anna" />

      <section className="search-content" aria-labelledby="search-title">
        <div className="search-intro">
          <p className="search-eyebrow">DISCOVER YOUR CAMPUS</p>
          <h1 id="search-title">Find what you're looking for.</h1>
          <p>Explore places, products and services around your campus.</p>
        </div>

        <form className="search-bar" role="search" onSubmit={submitSearch}>
          <Icon name="search" size={22} />
          <label className="visually-hidden" htmlFor="place-search">Search places and products</label>
          <input
            id="place-search"
            type="search"
            placeholder="Search places, products..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <section className="search-results" aria-labelledby="results-title">
          <div className="search-results-heading">
            <div>
              <span className="search-results-kicker">CAMPUS FINDS</span>
              <h2 id="results-title">Explore businesses</h2>
              <p aria-live="polite">
                {filteredPlaces.length} {filteredPlaces.length === 1 ? "result" : "results"}
                {searchTerm.trim() && <> for “{searchTerm.trim()}”</>}
              </p>
            </div>

            <label className="search-sort">
              <span>Sort by</span>
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                <option value="rating">Top rated</option>
                <option value="price">Lowest price</option>
              </select>
            </label>
          </div>

          {filteredPlaces.length > 0 ? (
            <div className="search-grid">
              {filteredPlaces.map((place) => <SearchResultCard key={place.id} place={place} />)}
            </div>
          ) : (
            <div className="search-empty" role="status">
              <span className="search-empty-icon"><Icon name="search" size={25} /></span>
              <h3>No results found</h3>
              <p>Try a different search term or browse another campus category.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("")
                  setSearchParams({}, { replace: true })
                }}
              >
                Clear search
              </button>
            </div>
          )}
        </section>
      </section>
    </main>
  )
}

export default Search
