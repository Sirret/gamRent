import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Logo from './Logo'
import Button from './Button'
import Icon from './Icon'
import Avatar from './Avatar'

// links each role sees after Listings and Map
const roleLinks = {
  guest: [{ to: '/login', label: 'Log in' }],
  renter: [{ to: '/my-inquiries', label: 'My inquiries' }],
  landlord: [{ to: '/dashboard', label: 'Dashboard' }],
  admin: [{ to: '/admin', label: 'Admin' }],
}

// main button each role sees, if any
const roleButton = {
  guest: { to: '/register', label: 'Register' },
  landlord: { to: '/listings/new', label: 'List a place' },
}

// role shown under the name in the phone menu
const roleLabels = { renter: 'Renter', landlord: 'Landlord', admin: 'Admin' }

const linkClass = ({ isActive }) =>
  `font-bold transition-press hover:text-clay ${isActive ? 'text-clay underline decoration-2 underline-offset-6' : 'text-ink'}`

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const onMap = useLocation().pathname === '/map'
  const [menuOpen, setMenuOpen] = useState(false)

  const role = user ? user.role : 'guest'
  const links = [{ to: '/listings', label: 'Listings' }, { to: '/map', label: 'Map' }, ...roleLinks[role]]
  const button = roleButton[role]

  const closeMenu = () => setMenuOpen(false)

  const handleLogout = () => {
    logout()
    closeMenu()
    navigate('/')
  }

  const userBlock = user && (
    <div className="flex items-center gap-3">
      <Avatar name={user.name} />
      <span className="font-bold">{user.name.split(' ')[0]}</span>
      <button type="button" onClick={handleLogout} className="text-link">
        Log out
      </button>
    </div>
  )

  return (
    <header className="border-b border-line bg-surface">
      <div className="page-container flex items-center justify-between py-4">
        <Logo />

        {/* laptop and tablet */}
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          {button && <Button to={button.to}>{button.label}</Button>}
          {userBlock}
        </nav>

        {/* phone; on the map a "List" link goes back to the listings */}
        <div className="flex items-center gap-4 md:hidden">
          {onMap && <Link to="/listings" className="text-link">List</Link>}
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="phone-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex size-touch items-center justify-center rounded-sm"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="phone-menu" aria-label="Main" className="border-t border-line md:hidden">
          <div className="page-container flex flex-col py-2">
            {/* who is logged in, kept apart from the links */}
            {user && (
              <div className="mb-2 flex items-center gap-3 border-b border-line py-4">
                <Avatar name={user.name} size="lg" />
                <div className="flex min-w-0 flex-col">
                  <span className="font-bold">{user.name}</span>
                  <span className="text-sm text-muted">{roleLabels[user.role]}</span>
                </div>
              </div>
            )}
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} onClick={closeMenu} className={(state) => `flex min-h-12 items-center ${linkClass(state)}`}>
                {link.label}
              </NavLink>
            ))}
            {button && (
              <Button to={button.to} onClick={closeMenu} className="my-2">
                {button.label}
              </Button>
            )}
            {/* log out on its own row at the bottom */}
            {user && (
              <div className="mt-2 border-t border-line pt-2">
                <button type="button" onClick={handleLogout} className="text-link flex min-h-12 w-full items-center">
                  Log out
                </button>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}

export default Navbar
