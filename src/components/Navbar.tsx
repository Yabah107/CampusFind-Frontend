import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'

const links = [
  ['Home', '/'],
  ['Explore', '/search'],
  ['Compare', '/compare'],
  ['Favorites', '/favorites'],
  ['Add Business', '/add-business'],
]

export default function Navbar({ userName }: { userName: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <header className="campus-navbar">
      <NavLink to="/" className="campus-brand" aria-label="CampusFind home">
        <span className="campus-brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /></svg>
        </span>
        <span>Campus<span>Find</span></span>
      </NavLink>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="campus-navigation"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="campus-navigation" className={menuOpen ? 'is-open' : ''} aria-label="Main navigation">
        {links.map(([label, to]) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) => [
              label === 'Add Business' ? 'nav-add-business' : '',
              isActive || (label === 'Explore' && pathname === '/explore') ? 'active' : '',
            ].filter(Boolean).join(' ')}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <span className="nav-user" aria-label={`Signed in as ${userName}`}>
        <span className="nav-user-avatar" aria-hidden="true">{userName.charAt(0).toUpperCase()}</span>
        <span>{userName}</span>
      </span>
    </header>
  )
}
