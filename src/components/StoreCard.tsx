import { useState } from 'react'
import type { Store } from '../pages/homeData'
import Icon from './Icon'

type Props = {
  store: Store
  liked?: boolean
  onToggleLike?: () => void
  onView?: () => void
}

export default function StoreCard({ store, liked, onToggleLike, onView }: Props) {
  const [imageFailed, setImageFailed] = useState(false)
  const [showDescription, setShowDescription] = useState(false)

  return (
    <article
      className="business-card"
      role="button"
      tabIndex={0}
      aria-expanded={showDescription}
      onClick={() => setShowDescription((current) => !current)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          setShowDescription((current) => !current)
        }
      }}
    >
      <div className="card-media">
        {store.image && !imageFailed
          ? <img src={store.image} alt="" loading="lazy" onError={() => setImageFailed(true)} />
          : <span className="image-fallback"><Icon name="store" size={35} /></span>}
        {store.rating && (
          <span className="rating-badge">
            <Icon name="star" size={14} />
            <b>{store.rating}</b>
            {store.reviews && <span>({store.reviews})</span>}
          </span>
        )}
        {onToggleLike && (
          <button
            type="button"
            className={liked ? 'favorite-button is-favorite' : 'favorite-button'}
            onClick={(event) => {
              event.stopPropagation()
              onToggleLike()
            }}
            aria-pressed={liked}
            aria-label={`${liked ? 'Remove' : 'Add'} ${store.name} ${liked ? 'from' : 'to'} favorites`}
          >
            <Icon name="heart" size={19} />
          </button>
        )}
      </div>
      <div className="card-info">
        <div className="card-copy">
          <h3>{store.name}</h3>
          <p>{store.location}</p>
          {showDescription && (
            <p className="card-description">
              {store.description ?? 'Campus listing with nearby services and offerings.'}
            </p>
          )}
        </div>
        {store.openStatus && <span className="open-status">{store.openStatus}</span>}
        {onView && (
          <button
            type="button"
            className="card-view-button"
            onClick={(event) => {
              event.stopPropagation()
              onView()
            }}
          >
            View details
            <Icon name="right" size={16} />
          </button>
        )}
      </div>
    </article>
  )
}
