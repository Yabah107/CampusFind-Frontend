import Icon from './Icon'

const navigationItems = [
  { label: 'Home', icon: 'home', active: true },
  { label: 'Search', icon: 'search', active: false },
  { label: 'Post', icon: 'plus', active: false },
  { label: 'Saved', icon: 'bookmark', active: false },
  { label: 'Profile', icon: 'user', active: false },
] as const

function BottomNavigation() {
  return (
    <nav className="bottom-navigation" aria-label="Main navigation">
      {navigationItems.map(({ label, icon, active }) => (
        <button
          className={`navigation-item${active ? ' is-active' : ''}${label === 'Post' ? ' post-navigation-item' : ''}`}
          type="button"
          key={label}
          aria-current={active ? 'page' : undefined}
          aria-label={label}
        >
          <span className="navigation-icon"><Icon name={icon} size={20} /></span>
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}

export default BottomNavigation
