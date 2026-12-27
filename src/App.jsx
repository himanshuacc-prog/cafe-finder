import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Coffee } from 'lucide-react'
import CafeCard from './components/CafeCard.jsx'
import DiscoveryCategories from './components/DiscoveryCategories.jsx'
import ExploreCafesPage from './components/ExploreCafesPage.jsx'
import ExploreLocations from './components/ExploreLocations.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import { cafes } from './data/cafes.js'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState(
    () => window.location.pathname === '/explore' ? 'explore' : 'home',
  )
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('Kathmandu Valley')
  const [category, setCategory] = useState('')
  const [favorites, setFavorites] = useState([])
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [selectedCafe, setSelectedCafe] = useState(null)
  const [ctaImageFailed, setCtaImageFailed] = useState(false)

  useEffect(() => {
    const syncPageWithLocation = () => {
      setCurrentPage(window.location.pathname === '/explore' ? 'explore' : 'home')
      window.scrollTo(0, 0)
    }

    window.addEventListener('popstate', syncPageWithLocation)
    return () => window.removeEventListener('popstate', syncPageWithLocation)
  }, [])

  useEffect(() => {
    document.title =
      currentPage === 'explore'
        ? 'Explore Cafes — Cafe Finder'
        : 'Cafe Finder — Find your perfect cafe'
  }, [currentPage])

  useEffect(() => {
    if (currentPage === 'home' && favoritesOnly) {
      document.getElementById('cafes')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [currentPage, favoritesOnly])

  const navigateTo = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path)
    }
    setCurrentPage(path === '/explore' ? 'explore' : 'home')
    window.scrollTo(0, 0)
  }

  const filteredCafes = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()

    return cafes.filter((cafe) => {
      const matchesSearch =
        !searchTerm ||
        [cafe.name, cafe.neighborhood, cafe.district, cafe.description, ...cafe.tags]
          .join(' ')
          .toLowerCase()
          .includes(searchTerm)
      const matchesLocation =
        location === 'Kathmandu Valley' || cafe.district === location
      const matchesCategory = !category || cafe.categories.includes(category)
      const matchesFavorite = !favoritesOnly || favorites.includes(cafe.id)

      return matchesSearch && matchesLocation && matchesCategory && matchesFavorite
    })
  }, [category, favorites, favoritesOnly, location, query])

  const scrollToCafes = () => {
    document.getElementById('cafes')?.scrollIntoView({ behavior: 'smooth' })
  }

  const searchCafes = (event) => {
    event.preventDefault()
    setCategory('')
    setFavoritesOnly(false)
    scrollToCafes()
  }

  const chooseCategory = (nextCategory) => {
    setCategory((current) => (current === nextCategory ? '' : nextCategory))
    setQuery('')
    setFavoritesOnly(false)
    scrollToCafes()
  }

  const chooseLocation = (nextLocation) => {
    setLocation(nextLocation)
    setQuery('')
    setCategory('')
    setFavoritesOnly(false)
    scrollToCafes()
  }

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id],
    )
  }

  const showFavorites = () => {
    setFavoritesOnly(true)
    setCategory('')
    setQuery('')
    setLocation('Kathmandu Valley')
    if (currentPage === 'explore') {
      navigateTo('/')
    } else {
      scrollToCafes()
    }
  }

  const resetFilters = () => {
    setQuery('')
    setLocation('Kathmandu Valley')
    setCategory('')
    setFavoritesOnly(false)
  }

  if (currentPage === 'explore') {
    return (
      <div className="site-shell min-h-screen">
        <Navbar
          currentPage="explore"
          onFavoritesClick={showFavorites}
          onNavigate={navigateTo}
        />
        <main>
          <ExploreCafesPage
            cafes={cafes}
            favorites={favorites}
            onFavoriteToggle={toggleFavorite}
            onViewDetails={setSelectedCafe}
          />
        </main>
        <Footer currentPage="explore" />
        {selectedCafe && (
          <CafeDetails
            cafe={selectedCafe}
            isFavorite={favorites.includes(selectedCafe.id)}
            onClose={() => setSelectedCafe(null)}
            onFavoriteToggle={toggleFavorite}
          />
        )}
      </div>
    )
  }

  return (
    <div className="site-shell min-h-screen">
      <Navbar
        currentPage="home"
        onFavoritesClick={showFavorites}
        onNavigate={navigateTo}
      />
      <main>
        <Hero
          query={query}
          location={location}
          onQueryChange={setQuery}
          onLocationChange={setLocation}
          onSearch={searchCafes}
        />
        <DiscoveryCategories
          activeCategory={category}
          onCategorySelect={chooseCategory}
        />

        <section className="featured-section section-wrap" id="cafes">
          <div className="section-heading featured-heading">
            <div>
              <span className="eyebrow">A GOOD PLACE TO BEGIN</span>
              <h2>
                {favoritesOnly
                  ? 'Your saved places'
                  : category
                    ? `${category} cafes`
                    : 'A few local favourites'}
              </h2>
              <p>
                {favoritesOnly
                  ? 'Your personal shortlist, all in one place.'
                  : 'A little inspiration for wherever the day takes you.'}
              </p>
            </div>
            <button className="text-link" onClick={resetFilters} type="button">
              {category || favoritesOnly || query || location !== 'Kathmandu Valley'
                ? 'See all cafes'
                : 'Explore all'}
              <ArrowRight size={17} strokeWidth={1.8} />
            </button>
          </div>

          <p className="demo-note">
            <span className="demo-dot" />
            Preview listings — sample data, not verified venue information.
          </p>

          {filteredCafes.length > 0 ? (
            <div className="cafe-grid">
              {filteredCafes.map((cafe, index) => (
                <CafeCard
                  key={cafe.id}
                  cafe={cafe}
                  index={index}
                  isFavorite={favorites.includes(cafe.id)}
                  onFavoriteToggle={toggleFavorite}
                  onViewDetails={setSelectedCafe}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-state-icon"><Coffee size={19} /></span>
              <h3>
                {favoritesOnly
                  ? 'Your shortlist is waiting.'
                  : 'No cafes found just yet.'}
              </h3>
              <p>
                {favoritesOnly
                  ? 'Tap the heart on a cafe you like and it will show up here.'
                  : 'Try another search or loosen up your filters.'}
              </p>
              <button className="button button-dark" onClick={resetFilters} type="button">
                Browse all cafes
              </button>
            </div>
          )}
        </section>

        <ExploreLocations onLocationSelect={chooseLocation} />

        <section className="closing-cta section-wrap" id="about">
          <div className="cta-copy">
            <span className="eyebrow eyebrow-light">YOUR NEXT LITTLE ESCAPE</span>
            <h2>There’s a table with your name on it.</h2>
            <p>
              Find a new corner of the valley to call your own. Your next
              favourite cafe is closer than you think.
            </p>
            <button
              className="button button-cream"
              onClick={() => {
                resetFilters()
                scrollToCafes()
              }}
              type="button"
            >
              Find your cafe <ArrowRight size={17} />
            </button>
          </div>
          <div className={`cta-image-wrap${ctaImageFailed ? ' has-fallback' : ''}`}>
            {!ctaImageFailed && (
              <img
                src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=85"
                alt="Sunlight falling across a cozy cafe table"
                loading="lazy"
                onError={() => setCtaImageFailed(true)}
              />
            )}
            <span className="cta-image-caption">A slower kind of afternoon</span>
          </div>
          <span className="cta-ornament" aria-hidden="true">✳</span>
        </section>
      </main>
      <Footer />

      {selectedCafe && (
        <CafeDetails
          cafe={selectedCafe}
          isFavorite={favorites.includes(selectedCafe.id)}
          onClose={() => setSelectedCafe(null)}
          onFavoriteToggle={toggleFavorite}
        />
      )}
    </div>
  )
}

function CafeDetails({ cafe, isFavorite, onClose, onFavoriteToggle }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      className="dialog-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      role="presentation"
    >
      <section
        aria-labelledby="cafe-dialog-title"
        aria-modal="true"
        className="cafe-dialog"
        role="dialog"
      >
        <button
          aria-label="Close cafe details"
          className="dialog-close"
          onClick={onClose}
          type="button"
        >
          &times;
        </button>
        <img
          className="dialog-image"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
            event.currentTarget.parentElement?.classList.add('has-fallback')
          }}
          src={cafe.image}
          alt={cafe.imageAlt}
        />
        <div className="dialog-content">
          <span className="eyebrow">{cafe.neighborhood} · {cafe.district}</span>
          <h2 id="cafe-dialog-title">{cafe.name}</h2>
          <p>{cafe.description}</p>
          <div className="detail-price">
            <span>Sample spend estimate</span>
            <strong>{cafe.price}</strong>
          </div>
          <p className="detail-disclaimer">
            This is a demo listing. Details and prices are illustrative and
            should be confirmed with the venue.
          </p>
          <button
            className="button button-dark dialog-favorite"
            onClick={() => onFavoriteToggle(cafe.id)}
            type="button"
          >
            {isFavorite ? 'Remove from saved' : 'Save this cafe'}
          </button>
        </div>
      </section>
    </div>
  )
}

export default App
