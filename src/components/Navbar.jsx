import { Coffee, Heart, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

function Navbar({
  currentPage = 'home',
  isDarkMode,
  onFavoritesClick,
  onNavigate,
  onThemeToggle,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  const closeMenu = () => setMenuOpen(false)
  const navigate = (event, path) => {
    event.preventDefault()
    onNavigate(path)
    closeMenu()
  }

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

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
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          ref={menuButtonRef}
          type="button"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`nav-content${menuOpen ? ' is-open' : ''}`} id="primary-navigation">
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
              href={currentPage === 'explore' ? '#explore-top' : '/explore'}
              onClick={currentPage === 'explore' ? closeMenu : (event) => navigate(event, '/explore')}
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
            <button
              aria-checked={isDarkMode}
              aria-label="Dark mode"
              className="theme-toggle"
              onClick={() => {
                onThemeToggle()
                closeMenu()
              }}
              role="switch"
              type="button"
            >
              <span>Dark mode</span>
              <span className="theme-switch-track" aria-hidden="true">
                <span className="theme-switch-thumb">
                  {isDarkMode ? <Moon size={12} /> : <Sun size={12} />}
                </span>
              </span>
            </button>
            <a
              href={currentPage === 'home' ? '#footer' : '/#footer'}
              onClick={
                currentPage === 'home'
                  ? closeMenu
                  : (event) => navigate(event, '/#footer')
              }
            >
              About
            </a>
          </div>
          <a
            className="nav-cta"
            href={
              currentPage === 'explore' ? '#explore-grid' : '/explore'
            }
            onClick={
              currentPage === 'explore'
                ? closeMenu
                : (event) => navigate(event, '/explore')
            }
          >
            Explore cafes <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
