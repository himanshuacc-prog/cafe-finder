import { Coffee, Heart, Menu, X } from 'lucide-react'
import { useState } from 'react'

function Navbar({ currentPage = 'home', onFavoritesClick, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)
  const navigate = (event, path) => {
    event.preventDefault()
    onNavigate(path)
    closeMenu()
  }

  return (
    <header className="site-header">
      <nav aria-label="Main navigation" className="navbar section-wrap">
        <a
          aria-label="Cafe Finder home"
          className="brand"
          href={currentPage === 'home' ? '#home' : '/'}
          onClick={currentPage === 'home' ? closeMenu : (event) => navigate(event, '/')}
        >
          <span className="brand-mark"><Coffee size={19} strokeWidth={1.8} /></span>
          <span className="brand-name">cafe<span>finder</span></span>
        </a>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`nav-content${menuOpen ? ' is-open' : ''}`}>
          <div className="nav-links">
            <a
              aria-current={currentPage === 'home' ? 'page' : undefined}
              href={currentPage === 'home' ? '#home' : '/'}
              onClick={currentPage === 'home' ? closeMenu : (event) => navigate(event, '/')}
            >
              Home
            </a>
            <a
              aria-current={currentPage === 'explore' ? 'page' : undefined}
              href={currentPage === 'home' ? '/explore' : '#explore-top'}
              onClick={currentPage === 'home' ? (event) => navigate(event, '/explore') : closeMenu}
            >
              Explore
            </a>
            <button
              className="nav-favorites"
              onClick={() => {
                onFavoritesClick()
                closeMenu()
              }}
              type="button"
            >
              <Heart size={15} strokeWidth={1.8} /> Favorites
            </button>
            <a
              href={currentPage === 'home' ? '#about' : '/#about'}
              onClick={closeMenu}
            >
              About
            </a>
          </div>
          <a
            className="nav-cta"
            href={currentPage === 'home' ? '#cafes' : '#explore-grid'}
            onClick={closeMenu}
          >
            Explore cafes <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
