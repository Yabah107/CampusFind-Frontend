import { useRef, useState, type ReactNode } from 'react'
import Icon from '../components/Icon'
import Navbar from '../components/Navbar'
import StoreCard from '../components/StoreCard'
import banner from '../assets/home/campus-banner.webp'
import { allStores, categories, discounts, favourites, promos, topRated, type Store } from './homeData'
import './HomePage.css'
import { useNavigate } from 'react-router-dom'

function Row({ title, children }: { title: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  return (
    <section className="section">
      <div className="section-head">
        <h2>{title}</h2>
        <button type="button" className="all" aria-label={`See more: ${title}`}
          onClick={() => track.current?.scrollBy({ left: track.current.clientWidth * 0.8, behavior: 'smooth' })}>
          All <Icon name="right" />
        </button>
      </div>
      <div className="row" ref={track}>{children}</div>
    </section>
  )
}

export default function HomePage({ userName = 'Anna' }: { userName?: string }) {
  const [query, setQuery] = useState('')
  const [first, setFirst] = useState(0)
  const [liked, setLiked] = useState<string[]>(['volta', 'kingdom'])
  const navigate = useNavigate()

  const toggle = (id: string) =>
    setLiked((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
  const turn = (step: number) => setFirst((i) => (i + step + promos.length) % promos.length)
  const results = allStores.filter((s) =>
    `${s.name} ${s.location}`.toLowerCase().includes(query.trim().toLowerCase()))

  const card = (store: Store, showOpen = false, likeable = true) => (
    <StoreCard key={store.id} store={store} showOpen={showOpen}
      liked={liked.includes(store.id)}
      onToggleLike={likeable ? () => toggle(store.id) : undefined} />
  )

  return (
    <div className="home">
      <Navbar userName={userName} />

      <div className="intro">
        <div className="intro-copy">
          <span className="intro-eyebrow">Your campus, all in one place</span>
          <h1>Hello, {userName}</h1>
          <p>Find your favorite campus spots</p>
        </div>
        <form
          className="search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            navigate(`/search${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`)
          }}
        >
          <Icon name="search" size={34} />

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What are you looking for....(pizza,burgers)"
            aria-label="Search campus spots"
          />

          <button type="submit" className="search-button">
            Search
          </button>
        </form>
      </div>

      <img className="banner" src={banner} alt="Aerial view of the University of Ghana campus" />

      <section className="promo">
        <h2>Campus Find has much to offer</h2>
        <div className="promo-wrap">
          <button type="button" className="arrow" onClick={() => turn(-1)} aria-label="Previous">
            <Icon name="left" size={60} />
          </button>
          <div className="promo-cards">
            {promos.map((_, i) => {
              const promo = promos[(first + i) % promos.length]
              return (
                <article key={promo.id} className={`promo-card ${promo.tone}`}>
                  <h3>{promo.title}</h3>
                  <p>{promo.text}<strong>CampusFind</strong></p>
                  <button type="button">Go</button>
                </article>
              )
            })}
          </div>
          <button type="button" className="arrow" onClick={() => turn(1)} aria-label="Next">
            <Icon name="right" size={60} />
          </button>
        </div>
      </section>

      <section className="section">
        <h2>What are you looking for?</h2>
        <div className="chips">
          {categories.map((c) => (
            <button type="button" key={c.label} className={c.filled ? 'chip filled' : 'chip'}>
              <Icon name={c.icon} size={32} /> {c.label}
            </button>
          ))}
        </div>
      </section>

      <Row title="Your recent favorites">{favourites.map((s) => card(s))}</Row>
      <Row title="Discounts for you">{discounts.map((s) => card(s, false, false))}</Row>
      <Row title="Top Rated Stores">{topRated.map((s) => card(s, true))}</Row>

      <section className="section" id="explore-all">
        <h2>Explore All</h2>
        {results.length === 0 && <p>No spots match “{query}”.</p>}
        <ul className="list">
          {results.map((s) => (
            <li key={s.id}>
              <div className="list-media">{s.image && <img src={s.image} alt="" />}</div>
              <div className="list-info">
                <h3>{s.name}</h3>
                <p>{s.location}</p>
                <div className="list-status">
                  <div>
                    <p className="where">In front of legon pool</p>
                    <p>Food ready in minutes</p>
                  </div>
                  <span className="open">Open now</span>
                </div>
              </div>
              <div className="list-side">
                <span className="score"><Icon name="star" /> <b>{s.rating}</b> ({s.reviews})</span>
                <button
                  type="button"
                  className="view"
                  onClick={() => navigate('/review')}
                >
                  View
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
