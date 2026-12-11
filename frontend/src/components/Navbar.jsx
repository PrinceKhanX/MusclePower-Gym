import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import './Navbar.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/#about', label: 'About' },
  { to: '/#facilities', label: 'Facilities' },
  { to: '/#programs', label: 'Programs' },
  { to: '/#trainers', label: 'Trainers' },
  { to: '/#pricing', label: 'Pricing' },
  { to: '/#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated, logout, loading } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location])

  const isActive = (to) => {
    if (to === '/') return location.pathname === '/' && location.hash === ''
    return location.pathname === '/' && location.hash === `#${to.split('#')[1]}`
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleDashboard = () => {
    if (user?.role === 'admin') navigate('/admin')
    else if (user?.role === 'member') navigate('/member')
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" aria-label="MusclePower Gym home">
          <Logo />
        </Link>

        <nav className={`navbar-nav ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className={`nav-link ${isActive(l.to) ? 'active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="navbar-actions">
          {loading ? (
            <span className="nav-link">Loading...</span>
          ) : isAuthenticated ? (
            <>
              <button onClick={handleDashboard} className="nav-link nav-dash">
                Dashboard
              </button>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Join Now</Link>
            </>
          )}
          <button className="navbar-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  )
}
