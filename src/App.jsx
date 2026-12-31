import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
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
const THEME_STORAGE_KEY = 'cafe-finder-theme'
const cafeIds = new Set(cafes.map((cafe) => cafe.id))

function readStoredTheme() {
  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (storedTheme === null) return { isDarkMode: true, error: '' }
    if (storedTheme === 'dark' || storedTheme === 'light') {
      return { isDarkMode: storedTheme === 'dark', error: '' }
    }

    throw new TypeError('Stored theme must be "dark" or "light".')
  } catch {
    return {
      isDarkMode: true,
      error: 'Saved display preference could not be loaded. Dark mode is enabled for this session.',
    }
  }
}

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
  const [pendingAnchor, setPendingAnchor] = useState('')
  const [pendingTopScroll, setPendingTopScroll] = useState(false)
  const [themeState, setThemeState] = useState(readStoredTheme)
  const isDarkMode = themeState.isDarkMode
  const [favoriteState, setFavoriteState] = useState(readStoredFavorites)
  const favorites = favoriteState.ids
  const [favoriteStorageError, setFavoriteStorageError] = useState(favoriteState.error)

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      isDarkMode ? '#171c19' : '#f8f7f2',
    )
  }, [isDarkMode])

  useEffect(() => {
    const syncPageWithLocation = () => {
      setRoute(resolveRoute())
      if (window.location.hash) {
        setPendingTopScroll(false)
        setPendingAnchor(decodeURIComponent(window.location.hash.slice(1)))
      } else {
        setPendingAnchor('')
        setPendingTopScroll(true)
      }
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
    if (!pendingTopScroll) return undefined

    const frame = window.requestAnimationFrame(() => {
      window.scrollTo(0, 0)
      setPendingTopScroll(false)
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pendingTopScroll, route])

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
      setPendingTopScroll(false)
      setPendingAnchor(decodeURIComponent(destination.hash.slice(1)))
    } else {
      setPendingAnchor('')
      setPendingTopScroll(true)
    }
  }

  const openCafe = (cafe) => {
    navigateTo(`/cafes/${encodeURIComponent(cafe.id)}`)
  }

  const searchCafes = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    if (location !== 'Kathmandu Valley') {
      params.set('location', location.toLowerCase())
    }
    const search = params.toString()
    navigateTo(`/explore${search ? `?${search}` : ''}`)
  }

  const chooseCategory = (mode) => {
    const modeSlug = mode.replace(/\s+Mode$/, '').toLowerCase()
    navigateTo(`/explore?mode=${encodeURIComponent(modeSlug)}`)
  }

  const chooseLocation = (district) => {
    const locationSlug = district.toLowerCase().replace(/\s+/g, '-')
    navigateTo(`/explore?location=${encodeURIComponent(locationSlug)}`)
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
    navigateTo('/explore?favorites=true')
  }

  const toggleTheme = () => {
    const nextIsDarkMode = !isDarkMode
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextIsDarkMode ? 'dark' : 'light')
      setThemeState({ isDarkMode: nextIsDarkMode, error: '' })
    } catch {
      setThemeState({
        isDarkMode: nextIsDarkMode,
        error: 'Display preference could not be saved in this browser.',
      })
    }
  }
  const storageNotice = [favoriteStorageError, themeState.error].filter(Boolean).join(' ')

  if (currentPage === 'detail') {
    return (
      <div className="site-shell min-h-screen">
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Navbar
          currentPage="detail"
          isDarkMode={isDarkMode}
          onFavoritesClick={showFavorites}
          onNavigate={navigateTo}
          onThemeToggle={toggleTheme}
        />
        <FavoritesStorageNotice message={storageNotice} />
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
          isDarkMode={isDarkMode}
          onFavoritesClick={showFavorites}
          onNavigate={navigateTo}
          onThemeToggle={toggleTheme}
        />
        <FavoritesStorageNotice message={storageNotice} />
        <main id="main-content" tabIndex="-1">
          <ExploreCafesPage
            cafes={cafes}
            favorites={favorites}
            key={window.location.search}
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
          isDarkMode={isDarkMode}
          onFavoritesClick={showFavorites}
          onNavigate={navigateTo}
          onThemeToggle={toggleTheme}
        />
        <FavoritesStorageNotice message={storageNotice} />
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
        isDarkMode={isDarkMode}
        onFavoritesClick={showFavorites}
        onNavigate={navigateTo}
        onThemeToggle={toggleTheme}
      />
      <FavoritesStorageNotice message={storageNotice} />
      <main id="main-content" tabIndex="-1">
        <Hero
          query={query}
          location={location}
          onQueryChange={setQuery}
          onLocationChange={setLocation}
          onSearch={searchCafes}
        />
        <DiscoveryCategories
          onCategorySelect={chooseCategory}
        />

        <section className="featured-section section-wrap" id="cafes">
          <div className="section-heading featured-heading">
            <div>
              <span className="eyebrow">A GOOD PLACE TO BEGIN</span>
              <h2>A few local favourites</h2>
              <p>A little inspiration for wherever the day takes you.</p>
            </div>
            <button
              className="text-link"
              onClick={() => navigateTo('/explore')}
              type="button"
            >
              Explore all
              <ArrowRight size={17} strokeWidth={1.8} />
            </button>
          </div>

          <p className="demo-note">
            <span className="demo-dot" />
            Preview listings — sample data, not verified venue information.
          </p>

          <div className="cafe-grid">
            {cafes.map((cafe, index) => (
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
        </section>

        <ExploreLocations onLocationSelect={chooseLocation} />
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
