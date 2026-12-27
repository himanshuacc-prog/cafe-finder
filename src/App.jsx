import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Coffee } from 'lucide-react'
import CafeCard from './components/CafeCard.jsx'
import DiscoveryCategories from './components/DiscoveryCategories.jsx'
import CafeDetailsPage from './components/CafeDetailsPage.jsx'
import ExploreCafesPage from './components/ExploreCafesPage.jsx'
import ExploreLocations from './components/ExploreLocations.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import NotFoundPage from './components/NotFoundPage.jsx'
import { cafes } from './data/cafes.js'
import './App.css'

const FAVORITES_STORAGE_KEY = 'cafe-finder-favorites'
const cafeIds = new Set(cafes.map((cafe) => cafe.id))

function readStoredFavorites() {
  try {
    const storedFavorites = window.localStorage.getItem(FAVORITES_STORAGE_KEY)
    if (storedFavorites === null) return { ids: [], error: '' }

    const parsedFavorites = JSON.parse(storedFavorites)
    if (
      !Array.isArray(parsedFavorites) ||
      parsedFavorites.some((id) => typeof id !== 'string')
    ) {
      throw new TypeError('Stored favorites must be an array of cafe IDs.')
    }

    return {
      ids: [...new Set(parsedFavorites.filter((id) => cafeIds.has(id)))],
      error: '',
    }
  } catch {
    return {
      ids: [],
      error: 'Saved favorites could not be loaded. Check browser storage and try again.',
    }
  }
}

function resolveRoute(pathname = window.location.pathname) {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/'
  const cafeMatch = normalizedPath.match(/^\/cafes\/([^/]+)$/)

  if (cafeMatch) return { page: 'detail', cafeId: cafeMatch[1] }
  if (normalizedPath === '/explore') return { page: 'explore', cafeId: null }
  if (normalizedPath === '/') return { page: 'home', cafeId: null }
  return { page: 'not-found', cafeId: null }
}

function App() {
  const [route, setRoute] = useState(() => resolveRoute())
  const currentPage = route.page
  const currentCafe =
    currentPage === 'detail'
      ? cafes.find((cafe) => cafe.id === route.cafeId)
      : null
  const currentCafeName = currentCafe?.name
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('Kathmandu Valley')
  const [category, setCategory] = useState('')
  const [pendingAnchor, setPendingAnchor] = useState('')
  const [favoriteState, setFavoriteState] = useState(readStoredFavorites)
  const favorites = favoriteState.ids
  const [favoriteStorageError, setFavoriteStorageError] = useState(favoriteState.error)
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [ctaImageFailed, setCtaImageFailed] = useState(false)

  useEffect(() => {
    const syncPageWithLocation = () => {
      setRoute(resolveRoute())
      window.scrollTo(0, 0)
    }

    window.addEventListener('popstate', syncPageWithLocation)
    return () => window.removeEventListener('popstate', syncPageWithLocation)
  }, [])

  useEffect(() => {
    document.title =
      currentPage === 'explore'
        ? 'Explore Cafes — Cafe Finder'
        : currentPage === 'detail'
        ? currentCafeName
          ? `${currentCafeName} — Cafe Finder`
          : 'Cafe not found — Cafe Finder'
        : currentPage === 'not-found'
          ? 'Page not found — Cafe Finder'
          : 'Cafe Finder — Find your perfect cafe'
  }, [currentCafeName, currentPage])

  useEffect(() => {
    if (!pendingAnchor) return undefined

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(pendingAnchor)?.scrollIntoView({ behavior: 'smooth' })
      setPendingAnchor('')
    })

    return () => window.cancelAnimationFrame(frame)
  }, [currentCafeName, currentPage, pendingAnchor])

  useEffect(() => {
    if (currentPage === 'home' && favoritesOnly) {
      document.getElementById('cafes')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [currentPage, favoritesOnly])

  const navigateTo = (path) => {
    const destination = new URL(path, window.location.origin)
    const normalizedPath = destination.pathname.replace(/\/+$/, '') || '/'
    const nextUrl = `${normalizedPath}${destination.search}${destination.hash}`

    if (
      window.location.pathname !== normalizedPath ||
      window.location.search !== destination.search ||
      window.location.hash !== destination.hash
    ) {
      window.history.pushState({}, '', nextUrl)
    }
    setRoute(resolveRoute(normalizedPath))
    if (destination.hash) {
      setPendingAnchor(decodeURIComponent(destination.hash.slice(1)))
    } else {
      setPendingAnchor('')
      window.scrollTo(0, 0)
    }
  }

  const openCafe = (cafe) => {
    navigateTo(`/cafes/${encodeURIComponent(cafe.id)}`)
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
    const nextFavorites = favorites.includes(id)
      ? favorites.filter((favoriteId) => favoriteId !== id)
      : [...favorites, id]

    setFavoriteState({ ...favoriteState, ids: nextFavorites })
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(nextFavorites))
      setFavoriteStorageError('')
    } catch {
      setFavoriteStorageError('Favorite changes could not be saved in this browser.')
    }
  }

  const showFavorites = () => {
    setFavoritesOnly(true)
    setCategory('')
    setQuery('')
    setLocation('Kathmandu Valley')
    if (currentPage !== 'home') {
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

  const hasHomeFilters = Boolean(
    category ||
    favoritesOnly ||
    query.trim() ||
    location !== 'Kathmandu Valley',
  )

  if (currentPage === 'detail') {
    return (
      <div className="site-shell min-h-screen">
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Navbar
          currentPage="detail"
          onFavoritesClick={showFavorites}
          onNavigate={navigateTo}
        />
        <FavoritesStorageNotice message={favoriteStorageError} />
        <main id="main-content" tabIndex="-1">
          <CafeDetailsPage
            cafe={currentCafe}
            isFavorite={currentCafe ? favorites.includes(currentCafe.id) : false}
            key={currentCafe?.id ?? 'not-found'}
            onFavoriteToggle={toggleFavorite}
            onNavigate={navigateTo}
          />
        </main>
        <Footer currentPage="detail" onNavigate={navigateTo} />
      </div>
    )
  }

  if (currentPage === 'explore') {
    return (
      <div className="site-shell min-h-screen">
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Navbar
          currentPage="explore"
          onFavoritesClick={showFavorites}
          onNavigate={navigateTo}
        />
        <FavoritesStorageNotice message={favoriteStorageError} />
        <main id="main-content" tabIndex="-1">
          <ExploreCafesPage
            cafes={cafes}
            favorites={favorites}
            onFavoriteToggle={toggleFavorite}
            onViewDetails={openCafe}
          />
        </main>
        <Footer currentPage="explore" onNavigate={navigateTo} />
      </div>
    )
  }

  if (currentPage === 'not-found') {
    return (
      <div className="site-shell min-h-screen">
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Navbar
          currentPage="not-found"
          onFavoritesClick={showFavorites}
          onNavigate={navigateTo}
        />
        <FavoritesStorageNotice message={favoriteStorageError} />
        <main id="main-content" tabIndex="-1">
          <NotFoundPage onNavigate={navigateTo} />
        </main>
        <Footer currentPage="not-found" onNavigate={navigateTo} />
      </div>
    )
  }

  return (
    <div className="site-shell min-h-screen">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navbar
        currentPage="home"
        onFavoritesClick={showFavorites}
        onNavigate={navigateTo}
      />
      <FavoritesStorageNotice message={favoriteStorageError} />
      <main id="main-content" tabIndex="-1">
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
            <button
              className="text-link"
              onClick={() => {
                if (hasHomeFilters) resetFilters()
                else navigateTo('/explore')
              }}
              type="button"
            >
              {hasHomeFilters ? 'See all cafes' : 'Explore all'}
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
                  onViewDetails={openCafe}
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
          <div
            aria-label={ctaImageFailed ? 'Sample cafe photo unavailable. A slower kind of afternoon.' : undefined}
            className={`cta-image-wrap${ctaImageFailed ? ' has-fallback' : ''}`}
            role={ctaImageFailed ? 'img' : undefined}
          >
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
      <Footer onNavigate={navigateTo} />
    </div>
  )
}

function FavoritesStorageNotice({ message }) {
  if (!message) return null
  return <p className="favorite-storage-notice section-wrap" role="alert">{message}</p>
}

export default App
