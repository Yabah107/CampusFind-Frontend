import { NavLink } from 'react-router-dom'

const links = [
  ['Home', '/'],
  ['Explore', '/explore'],
  ['Compare', '/compare'],
  ['Favorites', '/favorites'],
  ['Add Business', '/add-business'],
]

export default function Navbar({ userName }: { userName: string }) {
  return (
    <header className="navbar">
      <span className="avatar" aria-label={userName}>{userName.charAt(0)}</span>
      <nav>
        {links.map(([label, to]) => (
          <NavLink key={to} to={to} end>{label}</NavLink>
        ))}
      </nav>
    </header>
  )
}
