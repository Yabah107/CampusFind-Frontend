import { useMemo, useState } from 'react'
import campusFindLogo from '../assets/Campus Find Marketplace Logo.png'
import promotionImage from '../assets/hero image.jpg'
import BottomNavigation from '../components/BottomNavigation'
import Icon from '../components/Icon'
import type { IconName } from '../components/Icon'
import ProductCard from '../components/ProductCard'
import { sampleListings } from './homeData'
import { Link } from 'react-router-dom'

const categories: { label: string; icon: IconName }[] = [
  { label: 'Products', icon: 'shoppingCart' },
  { label: 'Services', icon: 'briefcase' },
  { label: 'Food & Drinks', icon: 'utensils' },
  { label: 'More', icon: 'grid' },
]

function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('More')

  const filteredListings = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return sampleListings.filter((listing) => {
      const matchesCategory = activeCategory === 'More' || listing.category === activeCategory
      const matchesQuery =
        query.length === 0 ||
        `${listing.name} ${listing.category} ${listing.location}`.toLowerCase().includes(query)

      return matchesCategory && matchesQuery
    })
  }, [activeCategory, searchQuery])

  return (
    <div className="home-page" id="home">
      <header className="site-header">
        <a className="brand-link" href="#home" aria-label="Campus Find home">
          <img src={campusFindLogo} alt="Campus Find" />
        </a>

        <div className="header-actions">
          <Link className="signin-button" to="/login">
            Sign In
          </Link>

          <Link className="signup-button" to="/register">
            Sign Up
          </Link>

        <button className="notification-button" type="button" aria-label="Notifications">
          <Icon name="bell" size={21} />
        </button>
      </div>
      </header>

      <main className="home-content">
        <label className="search-bar" id="search">
          <Icon name="search" size={20} />
          <input
            type="search"
            placeholder="Search for products, vendors, services..."
            aria-label="Search listings"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
          <span className="search-shortcut" aria-hidden="true">⌘ K</span>
        </label>

        <section className="promotion-banner" aria-labelledby="promotion-title">
          <div className="promotion-copy">
            <h1 id="promotion-title">Shop Smart<br /><span>on Campus!</span></h1>
            <p className="promotion-description">Find the best deals near you.</p>
            <a className="explore-button" href="#top-picks">
              Explore Now <span aria-hidden="true">→</span>
            </a>
          </div>
          <img
            className="promotion-image"
            src={promotionImage}
            alt="A shopping cart with bags beside a laptop"
          />
        </section>

        <section className="categories-section" aria-labelledby="categories-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">FIND WHAT YOU NEED</p>
              <h2 id="categories-title">Explore categories</h2>
            </div>
          </div>
          <div className="category-list">
            {categories.map(({ label, icon }) => (
              <button
                type="button"
                className={`category-button${activeCategory === label ? ' is-selected' : ''}`}
                key={label}
                aria-pressed={activeCategory === label}
                onClick={() => setActiveCategory(label)}
              >
                <span className="category-icon"><Icon name={icon} size={22} /></span>
                <span>{label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="top-picks-section" id="top-picks" aria-labelledby="top-picks-title">
          <div className="section-heading picks-heading">
            <div>
              <p className="eyebrow">A LITTLE INSPIRATION</p>
              <h2 id="top-picks-title">Top Picks</h2>
            </div>
            <button className="see-all-button" type="button" onClick={() => setActiveCategory('More')}>
              See all <span aria-hidden="true">→</span>
            </button>
          </div>
          <p className="sample-note">Sample listings for preview · Not live inventory</p>
          {filteredListings.length > 0 ? (
            <div className="listing-grid">
              {filteredListings.map((listing) => <ProductCard key={listing.id} listing={listing} />)}
            </div>
          ) : (
            <p className="empty-results">No sample listings match that search. Try another term.</p>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <a className="footer-wordmark" href="#home">Campus <span>Find</span></a>
          <p>Discover. Compare. Shop.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href="#top-picks">Explore listings</a>
        </nav>
      </footer>

      <BottomNavigation />
    </div>
  )
}

export default HomePage
