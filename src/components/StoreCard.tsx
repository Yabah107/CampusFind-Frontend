import type { Store } from '../pages/homeData'
import Icon from './Icon'

type Props = {
  store: Store
  liked?: boolean
  onToggleLike?: () => void
  showOpen?: boolean
}

export default function StoreCard({ store, liked, onToggleLike, showOpen }: Props) {
  return (
    <article className={showOpen ? 'card card-boxed' : 'card'}>
      <div className="card-media">
        {store.image && <img src={store.image} alt="" />}
        {store.rating && (
          <span className="badge"><Icon name="star" /> <b>{store.rating}</b> ({store.reviews})</span>
        )}
        {onToggleLike && (
          <button type="button" className={liked ? 'heart liked' : 'heart'} onClick={onToggleLike}
            aria-pressed={liked} aria-label={`Favourite ${store.name}`}>
            <Icon name="heart" size={38} />
          </button>
        )}
      </div>
      <div className="card-body">
        <div>
          <h3>{store.name}</h3>
          <p>{store.location}</p>
        </div>
        {showOpen && <span className="open">Open now</span>}
      </div>
    </article>
  )
}
