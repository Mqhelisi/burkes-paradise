import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'

const links = [
  { to: '/',          label: 'Home' },
  { to: '/about',     label: 'About', children: [
    { to: '/reviews', label: 'Reviews' }
  ]},
  { to: '/rates',     label: 'Rates' },
  { to: '/faq',       label: 'FAQ' },
  { to: '/gallery',   label: 'Gallery' },
  { to: '/directions',label: 'Directions' },
  { to: '/contact',   label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [mobileOpen, setMobile]   = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const activeClass = 'text-gold'
  const baseClass   = 'hover:text-gold transition-colors duration-200'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-forest/95 nav-scrolled py-3' : 'bg-forest py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="group flex flex-col leading-none">
          <span className="font-display text-ivory text-xl font-bold tracking-wide group-hover:text-gold transition-colors">
            Burkes' Paradise
          </span>
          <span className="text-amber text-[10px] tracking-[0.25em] uppercase font-body font-light">
            Bulawayo, Zimbabwe
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-body text-ivory/90">
          {links.map(link => (
            link.children ? (
              <div key={link.to} className="relative group">
                <NavLink
                  to={link.to}
                  className={({ isActive }) => `${baseClass} ${isActive ? activeClass : ''}`}
                >
                  {link.label}
                  <span className="ml-1 text-xs opacity-60">▾</span>
                </NavLink>
                <div className="absolute top-full left-0 mt-2 bg-forest border border-leaf/30 rounded shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-200 min-w-[120px]">
                  {link.children.map(child => (
                    <NavLink
                      key={child.to}
                      to={child.to}
                      className={({ isActive }) =>
                        `block px-4 py-2.5 text-ivory/80 hover:text-gold hover:bg-canopy/50 transition-colors text-sm ${isActive ? activeClass : ''}`
                      }
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `${baseClass} ${isActive ? activeClass : ''}`}
              >
                {link.label}
              </NavLink>
            )
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-ivory p-2 focus:outline-none"
          onClick={() => setMobile(o => !o)}
          aria-label="Toggle menu"
        >
          <span className="block w-5 h-0.5 bg-current mb-1 transition-transform" style={{ transform: mobileOpen ? 'rotate(45deg) translate(2px,6px)' : '' }} />
          <span className="block w-5 h-0.5 bg-current mb-1 transition-opacity" style={{ opacity: mobileOpen ? 0 : 1 }} />
          <span className="block w-5 h-0.5 bg-current transition-transform" style={{ transform: mobileOpen ? 'rotate(-45deg) translate(2px,-6px)' : '' }} />
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden mobile-menu-enter bg-forest border-t border-leaf/20 px-5 py-4 flex flex-col gap-1">
          {links.map(link => (
            <div key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobile(false)}
                className={({ isActive }) =>
                  `block py-2.5 text-ivory/90 hover:text-gold transition-colors font-body ${isActive ? 'text-gold' : ''}`
                }
              >
                {link.label}
              </NavLink>
              {link.children && link.children.map(child => (
                <NavLink
                  key={child.to}
                  to={child.to}
                  onClick={() => setMobile(false)}
                  className={({ isActive }) =>
                    `block py-2 pl-4 text-ivory/70 hover:text-gold transition-colors text-sm ${isActive ? 'text-gold' : ''}`
                  }
                >
                  {child.label}
                </NavLink>
              ))}
            </div>
          ))}
        </div>
      )}
    </header>
  )
}
