import { useState } from 'react'
import type { Listing } from '../pages/homeData'
import Icon from './Icon'

type ProductCardProps = {
  listing: Listing
}

function ProductCard({ listing }: ProductCardProps) {
  const [isSaved, setIsSaved] = useState(false)

  return (
    <article className="listing-card">
      <div className="listing-image-wrap">
        <img className="listing-image" src={listing.image} alt={listing.imageAlt} />
        <button
          className={`favorite-button${isSaved ? ' is-saved' : ''}`}
          type="button"
          aria-label={isSaved ? `Remove ${listing.name} from saved items` : `Save ${listing.name}`}
          aria-pressed={isSaved}
          onClick={() => setIsSaved((saved) => !saved)}
        >
          <Icon name="heart" size={19} />
        </button>
      </div>
      <div className="listing-details">
        <p className="listing-category">{listing.category}</p>
        <h3>{listing.name}</h3>
        <p className="listing-price">GH₵ {listing.price.toLocaleString('en-GH')}</p>
        <div className="listing-meta">
          <span><Icon name="mapPin" size={14} />{listing.location}</span>
          <span className="listing-rating"><Icon name="star" size={14} />{listing.rating.toFixed(1)}</span>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
