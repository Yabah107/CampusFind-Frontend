import { useMemo, useState } from 'react'
import Navbar from '../components/Navbar'
import bobaImage from '../assets/home/boba.webp'
import burgerImage from '../assets/home/burger-drink.webp'
import booksImage from '../assets/home/kingdom-books.webp'
import printingImage from '../assets/home/printing-press.webp'
import './ComparePage.css'

interface Offer {
  id: string
  business: string
  location: string
  price: number
  rating: number
  distance: string
}

interface Product {
  id: string
  name: string
  category: string
  unit: string
  description: string
  image: string
  offers: Offer[]
}

const products: Product[] = [
  {
    id: 'jollof',
    name: 'Jollof rice & chicken',
    category: 'Meals',
    unit: 'per plate',
    description: 'A hearty serving of seasoned jollof rice with tender chicken, a popular campus meal option.',
    image: burgerImage,
    offers: [
      { id: 'delish-jollof', business: 'Delish Restaurant', location: 'Legon Poolside', price: 45, rating: 4.8, distance: '0.3 km' },
      { id: 'chicken-jollof', business: 'Chicken Man', location: 'Balme Library', price: 40, rating: 4.6, distance: '0.6 km' },
      { id: 'pent-jollof', business: 'Pent Kitchen', location: 'Pent Block A', price: 42, rating: 4.7, distance: '0.8 km' },
    ],
  },
  {
    id: 'milk-tea',
    name: 'Classic milk tea',
    category: 'Drinks',
    unit: 'per cup',
    description: 'A creamy, refreshing milk tea with a smooth tea flavour and chewy toppings.',
    image: bobaImage,
    offers: [
      { id: 'boba-classic', business: 'Boba King', location: 'Legon Poolside', price: 28, rating: 4.9, distance: '0.4 km' },
      { id: 'sweet-tea', business: 'Sweet Top Bites', location: 'Pent Block C', price: 25, rating: 4.5, distance: '0.9 km' },
      { id: 'cafe-tea', business: 'Campus Cafe', location: 'Balme Library', price: 30, rating: 4.4, distance: '0.7 km' },
    ],
  },
  {
    id: 'printing',
    name: 'A4 black & white print',
    category: 'Printing',
    unit: 'per page',
    description: 'Standard A4 black-and-white printing for notes, assignments and other coursework documents.',
    image: printingImage,
    offers: [
      { id: 'volta-print', business: 'Volta Printing Press', location: 'Volta Hall Annex A', price: 0.6, rating: 4.8, distance: '0.5 km' },
      { id: 'library-print', business: 'Library Print Hub', location: 'Balme Library', price: 0.75, rating: 4.5, distance: '0.7 km' },
      { id: 'quick-print', business: 'Quick Print', location: 'Pent Block B', price: 0.8, rating: 4.3, distance: '1.0 km' },
    ],
  },
  {
    id: 'course-book',
    name: 'Introduction to Economics',
    category: 'Books',
    unit: 'per book',
    description: 'An introductory economics textbook covering core principles, markets and economic decision-making.',
    image: booksImage,
    offers: [
      { id: 'kingdom-book', business: 'Kingdom Books', location: 'Legon Poolside', price: 95, rating: 4.7, distance: '0.6 km' },
      { id: 'campus-bookshop', business: 'Campus Bookshop', location: 'Main Campus', price: 110, rating: 4.6, distance: '0.4 km' },
      { id: 'readers-book', business: 'Readers Corner', location: 'Akuafo Hall', price: 100, rating: 4.4, distance: '1.1 km' },
    ],
  },
]

const categories = ['All items', ...new Set(products.map((product) => product.category))]
const currency = new Intl.NumberFormat('en-GH', {
  style: 'currency',
  currency: 'GHS',
  maximumFractionDigits: 2,
})

function ComparePage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All items')
  const [selectedId, setSelectedId] = useState(products[0].id)

  const visibleProducts = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = category === 'All items' || product.category === category
      const matchesSearch = !searchTerm || [
        product.name,
        product.category,
        ...product.offers.map((offer) => offer.business),
      ].some((value) => value.toLowerCase().includes(searchTerm))
      return matchesCategory && matchesSearch
    })
  }, [category, query])

  const selectedProduct = visibleProducts.find((product) => product.id === selectedId) ?? visibleProducts[0]
  const rankedOffers = selectedProduct
    ? [...selectedProduct.offers].sort((first, second) => first.price - second.price)
    : []
  const lowestPrice = rankedOffers[0]?.price
  const highestPrice = rankedOffers[rankedOffers.length - 1]?.price

  return (
    <div className="compare-page">
      <Navbar userName="Anna" />

      <main className="compare-content">
        <section className="compare-hero" aria-labelledby="compare-title">
          <div className="compare-hero-copy">
            <span className="compare-eyebrow">SHOP SMARTER ON CAMPUS</span>
            <h1 id="compare-title">Good finds.<br /><span>Better prices.</span></h1>
            <p>Compare the same essentials across campus businesses and find the right value, close to you.</p>
            <div className="compare-proof">
              <span className="proof-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M4 17 9 12l3 3 7-8" /><path d="M14 7h5v5" /></svg>
              </span>
              <span>One campus, more ways to save</span>
            </div>
          </div>

          <div className="compare-search-card">
            <label htmlFor="compare-search">What are you looking for?</label>
            <div className="compare-search-control">
              <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></svg>
              <input
                id="compare-search"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search meals, books, printing..."
                type="search"
                value={query}
              />
            </div>
            <div className="compare-category-list" aria-label="Filter by category">
              {categories.map((item) => (
                <button
                  aria-pressed={category === item}
                  className={category === item ? 'is-active' : ''}
                  key={item}
                  onClick={() => setCategory(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="compare-workspace" aria-label="Campus price comparison">
          <div className="compare-products">
            <div className="compare-section-heading">
              <div>
                <span className="compare-step">01 / PICK AN ITEM</span>
                <h2>Popular comparisons</h2>
              </div>
              <span className="result-count">{visibleProducts.length} items</span>
            </div>

            {visibleProducts.length > 0 ? (
              <div className="compare-product-grid">
                {visibleProducts.map((product) => {
                  const cheapest = Math.min(...product.offers.map((offer) => offer.price))
                  const isSelected = selectedProduct?.id === product.id
                  return (
                    <button
                      aria-pressed={isSelected}
                      className={`compare-product-card${isSelected ? ' is-selected' : ''}`}
                      key={product.id}
                      onClick={() => setSelectedId(product.id)}
                      type="button"
                    >
                      <span className="product-image-wrap">
                        <img src={product.image} alt="" />
                        <span className="product-category">{product.category}</span>
                      </span>
                      <span className="product-card-info">
                        <strong>{product.name}</strong>
                        <span>{product.offers.length} campus businesses</span>
                        <span className="product-price-row">
                          <span>From <b>{currency.format(cheapest)}</b></span>
                          <span className="product-compare-label">Compare <span aria-hidden="true">→</span></span>
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            ) : (
              <div className="compare-empty">
                <span aria-hidden="true">⌕</span>
                <strong>No matches yet</strong>
                <p>Try another search or choose a different category.</p>
                <button type="button" onClick={() => { setQuery(''); setCategory('All items') }}>Clear filters</button>
              </div>
            )}
          </div>

          <section className="comparison-panel" aria-live="polite" aria-label="Selected item price comparison">
            {selectedProduct ? (
              <>
                <div className="comparison-panel-heading">
                  <div>
                    <span className="compare-step">02 / COMPARE LOCAL OFFERS</span>
                    <h2>Best price, nearby</h2>
                  </div>
                  <span className="offer-count">{rankedOffers.length} offers</span>
                </div>

                <div className="selected-product">
                  <img src={selectedProduct.image} alt="" />
                  <div>
                    <span>{selectedProduct.category}</span>
                    <h3>{selectedProduct.name}</h3>
                    <p className="product-description">{selectedProduct.description}</p>
                    <p className="selected-product-unit">Prices shown {selectedProduct.unit}</p>
                  </div>
                </div>

                <div className="comparison-summary">
                  <div>
                    <span>Lowest price</span>
                    <strong>{currency.format(lowestPrice ?? 0)}</strong>
                  </div>
                  <span className="saving-badge">
                    Save {currency.format((highestPrice ?? 0) - (lowestPrice ?? 0))}
                  </span>
                </div>

                <ol className="offer-list">
                  {rankedOffers.map((offer, index) => (
                    <li className={index === 0 ? 'best-offer' : ''} key={offer.id}>
                      <span className="offer-rank">{String(index + 1).padStart(2, '0')}</span>
                      <div className="offer-details">
                        <strong>{offer.business}</strong>
                        <span>{offer.location} <i>·</i> {offer.distance}</span>
                        <span className="offer-rating"><span aria-hidden="true">★</span> {offer.rating.toFixed(1)} campus rating</span>
                      </div>
                      <div className="offer-price">
                        <strong>{currency.format(offer.price)}</strong>
                        {index === 0 && <span>Best price</span>}
                      </div>
                    </li>
                  ))}
                </ol>

                <p className="sample-data-note">
                  Sample listings for the page preview. Connect live campus business data to show current prices.
                </p>
              </>
            ) : (
              <div className="compare-empty comparison-empty">
                <span aria-hidden="true">⌕</span>
                <strong>Select an item to compare</strong>
                <p>Choose an item or clear your filters to see campus offers.</p>
              </div>
            )}
          </section>
        </section>
      </main>
    </div>
  )
}

export default ComparePage
