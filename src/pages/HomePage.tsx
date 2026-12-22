import { useRef, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon'
import Navbar from '../components/Navbar'
import StoreCard from '../components/StoreCard'
import banner from '../assets/home/heroimage.png'
import { allStores, categories, discounts, favourites, promos, topRated, type Store } from './homeData'
import './HomePage.css'

function Row({
  title,
  description,
  id,
  children,
}: {
  title: string
  description?: string
  id?: string
  children: ReactNode
}) {
  const track = useRef<HTMLDivElement>(null)

  return (
    <section className="home-section" id={id}>
      <div className="section-heading">
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        <button
          type="button"
          className="section-scroll"
          aria-label={`Scroll ${title} to the next businesses`}
          onClick={() => track.current?.scrollBy({ left: track.current.clientWidth * 0.8, behavior: 'smooth' })}
        >
          <span>See more</span>
          <Icon name="right" size={18} />
        </button>
      </div>
      <div className="business-row" ref={track}>{children}</div>
    </section>
  )
}

export default function HomePage({ userName = 'Anna' }: { userName?: string }) {
  const [query, setQuery] = useState('')
  const [firstPromo, setFirstPromo] = useState(0)
  const [liked, setLiked] = useState<string[]>(['volta', 'kingdom'])
  const navigate = useNavigate()

  const toggleFavourite = (id: string) => {
    setLiked((current) => current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id])
  }
  const movePromo = (step: number) => {
    setFirstPromo((current) => (current + step + promos.length) % promos.length)
  }
  const results = allStores.filter((store) =>
    `${store.name} ${store.location}`.toLowerCase().includes(query.trim().toLowerCase()))

  const renderStore = (store: Store, options: { favorite?: boolean; details?: boolean } = {}) => (
    <StoreCard
      key={store.id}
      store={store}
      liked={liked.includes(store.id)}
      onToggleLike={options.favorite ? () => toggleFavourite(store.id) : undefined}
      onView={options.details ? () => navigate('/review') : undefined}
    />
  )

  const handlePromo = (id: string) => {
    if (id === 'find') {
      navigate('/search')
    } else if (id === 'add') {
      document.getElementById('favorites')?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/add-business')
    }
  }

  return (
    <div className="home">
      <Navbar userName={userName} />

      <main>
        <section className="home-hero" aria-labelledby="home-title">
          <div className="hero-copy">
            <span className="intro-eyebrow">Your campus, all in one place</span>
            <p className="greeting">Welcome back, {userName}</p>
            <h1 id="home-title">Everything you need,<br />right around campus.</h1>
            <p className="hero-description">
              Discover the places, products and services that make campus life easier.
            </p>
          </div>

          <form
            className="home-search"
            role="search"
            onSubmit={(event) => {
              event.preventDefault()
              navigate(`/search${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`)
            }}
          >
            <Icon name="search" size={23} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search food, stores, services..."
              aria-label="Search campus businesses"
            />
            <button type="submit">Search</button>
          </form>

          <div className="campus-banner">
            <img src={banner} alt="Aerial view of the University of Ghana campus" />
            <span className="banner-caption">Made for campus. Built for community.</span>
          </div>
        </section>

        <section className="promo-section" aria-labelledby="promo-title">
          <div className="section-heading promo-heading">
            <div>
              <span className="section-kicker">A little more campus, all in one place</span>
              <h2 id="promo-title">Find your next campus favourite</h2>
            </div>
            <div className="carousel-controls">
              <button type="button" onClick={() => movePromo(-1)} aria-label="Previous promotion">
                <Icon name="left" size={19} />
              </button>
              <button type="button" onClick={() => movePromo(1)} aria-label="Next promotion">
                <Icon name="right" size={19} />
              </button>
            </div>
          </div>
          <div className="promo-cards">
            {promos.map((_, index) => {
              const promo = promos[(firstPromo + index) % promos.length]
              return (
                <article
                  key={promo.id}
                  className={`promo-card promo-${promo.id}${index === 0 ? ' promo-featured' : ''}`}
                  aria-label={promo.title}
                >
                  <span className="promo-icon">
                    <Icon name={promo.id === 'find' ? 'search' : promo.id === 'add' ? 'heart' : 'store'} size={23} />
                  </span>
                  <h3>{promo.title}</h3>
                  <p>{promo.text}</p>
                  <button type="button" onClick={() => handlePromo(promo.id)}>
                    {promo.cta}
                    <Icon name="right" size={17} />
                  </button>
                </article>
              )
            })}
          </div>
          <div className="carousel-dots" aria-label="Promotion position">
            {promos.map((promo, index) => (
              <button
                key={promo.id}
                type="button"
                className={index === firstPromo ? 'is-active' : ''}
                aria-label={`Show promotion ${index + 1}`}
                aria-pressed={index === firstPromo}
                onClick={() => setFirstPromo(index)}
              />
            ))}
          </div>
        </section>

        <section className="home-section category-section" aria-labelledby="category-title">
          <div className="section-heading">
            <div>
              <h2 id="category-title">What are you looking for?</h2>
              <p>Browse by category to find your kind of campus spot.</p>
            </div>
          </div>
          <div className="category-list">
            {categories.map((category) => (
              <button
                type="button"
                key={category.label}
                className="category-chip"
                onClick={() => navigate(`/search?q=${encodeURIComponent(category.label)}`)}
              >
                <span className="category-icon"><Icon name={category.icon} size={20} /></span>
                {category.label}
                <Icon name="right" size={16} />
              </button>
            ))}
          </div>
        </section>

        <Row title="Your recent favourites" id="favorites">
          {favourites.map((store) => renderStore(store, { favorite: true, details: true }))}
        </Row>

        <Row
          title="Discounts for you"
          description="Browse campus businesses. Discount details appear when available."
        >
          {discounts.map((store) => renderStore(store, { details: true }))}
        </Row>

        <Row title="Top-rated stores">
          {topRated.map((store) => renderStore(store, { details: true }))}
        </Row>

        <section className="home-section explore-section" id="explore-all">
          <div className="section-heading explore-heading">
            <div>
              <span className="section-kicker">Around your campus</span>
              <h2>Explore all</h2>
              <p>Find a place to eat, shop, study or get things done.</p>
            </div>
            <span className="explore-count">{results.length} {results.length === 1 ? 'business' : 'businesses'}</span>
          </div>

          {results.length === 0 ? (
            <div className="explore-empty">
              <Icon name="search" size={24} />
              <p>No campus businesses match “{query}”. Try another search.</p>
            </div>
          ) : (
            <ul className="business-grid">
              {results.map((store) => (
                <li key={store.id}>
                  <StoreCard store={store} onView={() => navigate('/review')} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  )
}
