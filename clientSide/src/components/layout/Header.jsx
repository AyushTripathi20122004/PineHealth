import { useContext, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Mountain, ArrowUpRight, Menu, X } from 'lucide-react'
import { AppContext } from '../../context/AppContext'

export default function Header() {
  const [open, setOpen] = useState(false)

  const { userDetails } = useContext(AppContext)
  
  const path = useLocation().pathname
  const nav = [
    { href: '/about', label: 'Our story' },
    { href: '/cottages', label: 'The cottages' },
    { href: '/bookings', label: 'Your stay' },
  ]

  return (
    <header className={`site-header ${path === '/' ? 'on-hero' : 'on-paper'}`}>
      <Link to="/" className="brand" aria-label="Pine & Hearth home">
        <span className="brand-mark">
          <Mountain size={21} strokeWidth={1.4} />
        </span>
        <span>
          PINE <i>&</i> HEARTH
          <small>MASHOBRA · HIMACHAL</small>
        </span>
      </Link>

      <nav
        className={open ? 'main-nav is-open' : 'main-nav'}
        aria-label="Main navigation"
      >
        {nav.map(item => (
          <Link
            onClick={() => setOpen(false)}
            className={path === item.href ? 'active' : ''}
            to={item.href}
            key={item.href}
          >
            {item.label}
          </Link>
        ))}


        <Link
          to={userDetails?.role === 'admin'? "/admin" :'/account'}
          onClick={() => setOpen(false)}
          className="nav-account"
        >
          {userDetails?.role === 'admin'?"Admin":'Account'} <ArrowUpRight size={14} />
        </Link>

      </nav>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close navigation' : 'Open navigation'}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}
