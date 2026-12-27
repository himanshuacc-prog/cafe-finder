import { useEffect, useMemo, useRef, useState } from 'react'
import { Coffee, MapPin, Search, SlidersHorizontal, X } from 'lucide-react'
import CafeCard from './CafeCard.jsx'
import ExploreCafeMap from './ExploreCafeMap.jsx'
import { discoveryModes } from '../data/discoveryModes.js'

const facilities = [
  'Charging',
  'Group seating',
  'Outdoor seating',
  'Wi-Fi',
  'Quiet seating',
]

const budgetMatches = {
  under800: (cafe) => cafe.priceMax <= 800,
  between800And900: (cafe) => cafe.priceMax > 800 && cafe.priceMax <= 900,
  over900: (cafe) => cafe.priceMax > 900,
}
const modes = Object.values(discoveryModes)
const emptyFilters = {
  query: '',
  mode: '',
  location: '',
  budget: '',
  facility: '',
  atmosphere: '',
  favoritesOnly: false,
}

function slug(value) {
  return value.toLowerCase().trim().replace(/\s+/g, '-')
}

function readFilters(search, cafes) {
  const params = new URLSearchParams(search)
  const modeValue = (params.get('mode') || '').trim().toLowerCase()
  const mode = Object.entries(discoveryModes).find(
    ([key, value]) => key === modeValue || slug(value) === modeValue,
  )?.[1] || ''
  const districts = [...new Set(cafes.map((cafe) => cafe.district))]
  const locationValue = slug(params.get('location') || '')
  const location = districts.find((district) => slug(district) === locationValue) || ''
  const budgetValue = (params.get('budget') || '').trim().toLowerCase()
  const budget = Object.hasOwn(budgetMatches, budgetValue) ? budgetValue : ''
  const facilityValue = (params.get('facility') || '').trim().toLowerCase()
  const facility = facilities.find((item) => item.toLowerCase() === facilityValue) || ''
  const atmosphereValue = (params.get('atmosphere') || '').trim().toLowerCase()
  const atmospheres = new Set(cafes.flatMap((cafe) => cafe.atmosphere))
  const atmosphere = [...atmospheres].find(
    (item) => item.toLowerCase() === atmosphereValue,
  ) || ''

  return {
    query: (params.get('q') || '').trim(),
    mode,
    location,
    budget,
    facility,
    atmosphere,
    favoritesOnly: (params.get('favorites') || '').toLowerCase() === 'true',
  }
}

function filtersToSearch(filters) {
  const params = new URLSearchParams()
  if (filters.query) params.set('q', filters.query)
  if (filters.mode) {
    const modeKey = Object.entries(discoveryModes).find(
      ([, value]) => value === filters.mode,
    )?.[0]
    if (modeKey) params.set('mode', modeKey)
  }
  if (filters.location) params.set('location', slug(filters.location))
  if (filters.budget) params.set('budget', filters.budget)
  if (filters.facility) params.set('facility', filters.facility)
  if (filters.atmosphere) params.set('atmosphere', filters.atmosphere)
  if (filters.favoritesOnly) params.set('favorites', 'true')
  const search = params.toString()
  return search ? `?${search}` : ''
}

function ExploreCafesPage({ cafes, favorites, onFavoriteToggle, onViewDetails }) {
  const [filters, setFilters] = useState(() => readFilters(window.location.search, cafes))
  const queryEditStarted = useRef(false)
  const { query, mode, location, budget, facility, atmosphere, favoritesOnly } = filters

  const atmospheres = useMemo(
    () => [...new Set(cafes.flatMap((cafe) => cafe.atmosphere))].sort(),
    [cafes],
  )
  const districts = useMemo(
    () => [...new Set(cafes.map((cafe) => cafe.district))].sort(),
    [cafes],
  )

  useEffect(() => {
    const syncFiltersFromUrl = () => {
      queryEditStarted.current = false
      setFilters(readFilters(window.location.search, cafes))
    }

    window.addEventListener('popstate', syncFiltersFromUrl)
    return () => window.removeEventListener('popstate', syncFiltersFromUrl)
  }, [cafes])

  useEffect(() => {
    const search = filtersToSearch(filters)
    if (window.location.search !== search) {
      window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname}${search}`,
      )
    }
  }, [filters])

  const updateFilter = (name, value, historyMethod = 'pushState') => {
    const nextFilters = { ...filters, [name]: value }
    setFilters(nextFilters)
    const search = filtersToSearch(nextFilters)
    const nextUrl = `${window.location.pathname}${search}`
    if (nextUrl === `${window.location.pathname}${window.location.search}`) return

    window.history[historyMethod](window.history.state, '', nextUrl)
  }

  const filteredCafes = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()

    return cafes.filter((cafe) => {
      const matchesSearch =
        !searchTerm ||
        [cafe.name, cafe.neighborhood, cafe.district]
          .join(' ')
          .toLowerCase()
          .includes(searchTerm)
      const matchesMode = !mode || cafe.categories.includes(mode)
      const matchesLocation = !location || cafe.district === location
      const matchesBudget = !budget || budgetMatches[budget](cafe)
      const matchesFacility =
        !facility || cafe.amenities.sampleAvailable.includes(facility)
      const matchesAtmosphere =
        !atmosphere || cafe.atmosphere.includes(atmosphere)
      const matchesFavorites = !favoritesOnly || favorites.includes(cafe.id)

      return (
        matchesSearch &&
        matchesMode &&
        matchesLocation &&
        matchesBudget &&
        matchesFacility &&
        matchesAtmosphere &&
        matchesFavorites
      )
    })
  }, [atmosphere, budget, cafes, facility, favorites, favoritesOnly, location, mode, query])

  const hasFilters = Boolean(
    query || mode || location || budget || facility || atmosphere || favoritesOnly,
  )

  const clearFilters = () => {
    queryEditStarted.current = false
    setFilters(emptyFilters)
    window.history.pushState(window.history.state, '', window.location.pathname)
  }

  const submitSearch = (event) => {
    event.preventDefault()
    queryEditStarted.current = false
    document.getElementById('explore-grid')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="explore-page">
      <section className="explore-intro section-wrap" id="explore-top">
        <div className="explore-intro-copy">
          <span className="eyebrow">A LITTLE PLACE FOR EVERY KIND OF DAY</span>
          <h1>Find your next<br /><em>local favourite.</em></h1>
          <p>
            Browse sample cafe listings across Kathmandu Valley. Search by
            name or neighbourhood, then narrow things down to your kind of place.
          </p>
          <span className="explore-location-note">
            <MapPin size={15} strokeWidth={1.8} />
            Kathmandu Valley, Nepal
          </span>
        </div>
        <div aria-hidden="true" className="explore-intro-art">
          <span className="explore-art-ring" />
          <span className="explore-art-icon"><Coffee size={35} strokeWidth={1.35} /></span>
          <span className="explore-art-caption">TAKE YOUR TIME</span>
        </div>
      </section>

      <section aria-label="Search and filter sample cafes" className="explore-controls">
        <div className="section-wrap">
          <form
            className="explore-search-form"
            onSubmit={submitSearch}
            role="search"
          >
            <label className="explore-search-field" htmlFor="explore-search">
              <Search aria-hidden="true" size={19} strokeWidth={1.8} />
              <span className="sr-only">Search cafes by name or location</span>
              <input
                autoComplete="off"
                id="explore-search"
                onBlur={() => { queryEditStarted.current = false }}
                onChange={(event) => {
                  const historyMethod = queryEditStarted.current ? 'replaceState' : 'pushState'
                  queryEditStarted.current = true
                  updateFilter('query', event.target.value, historyMethod)
                }}
                placeholder="Search a cafe or neighbourhood"
                type="search"
                value={query}
              />
            </label>
            <button className="explore-search-button" type="submit">
              Search cafes
            </button>
          </form>

          <div className="explore-filter-heading">
            <span><SlidersHorizontal size={14} /> FILTER YOUR FIND</span>
            <span>Choose what matters for this visit.</span>
          </div>
          <div className="explore-filters">
            <label className="explore-filter">
              <span>Discovery mode</span>
              <select
                aria-label="Filter by mode"
                onChange={(event) => updateFilter('mode', event.target.value)}
                value={mode}
              >
                <option value="">Any mode</option>
                {modes.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="explore-filter">
              <span>District</span>
              <select
                aria-label="Filter by district"
                onChange={(event) => updateFilter('location', event.target.value)}
                value={location}
              >
                <option value="">All districts</option>
                {districts.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="explore-filter">
              <span>Budget · max estimate</span>
              <select
                aria-label="Filter by budget"
                onChange={(event) => updateFilter('budget', event.target.value)}
                value={budget}
              >
                <option value="">Any budget</option>
                <option value="under800">NPR 800 or less</option>
                <option value="between800And900">Over NPR 800–900</option>
                <option value="over900">Over NPR 900</option>
              </select>
            </label>
            <label className="explore-filter">
              <span>Sample facilities</span>
              <select
                aria-label="Filter by facility"
                onChange={(event) => updateFilter('facility', event.target.value)}
                value={facility}
              >
                <option value="">Any facility</option>
                {facilities.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="explore-filter">
              <span>Atmosphere</span>
              <select
                aria-label="Filter by atmosphere"
                onChange={(event) => updateFilter('atmosphere', event.target.value)}
                value={atmosphere}
              >
                <option value="">Any atmosphere</option>
                {atmospheres.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="explore-filter">
              <span>Saved cafes</span>
              <select
                aria-label="Filter by saved cafes"
                onChange={(event) => updateFilter('favoritesOnly', event.target.value === 'true')}
                value={favoritesOnly ? 'true' : 'false'}
              >
                <option value="false">All cafes</option>
                <option value="true">Favorites only</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <ExploreCafeMap cafes={filteredCafes} />

      <section
        aria-labelledby="explore-results-title"
        className="explore-results section-wrap"
        id="explore-grid"
      >
        <div className="explore-results-heading">
          <div>
            <span className="eyebrow">A FEW PLACES TO START</span>
            <h2 id="explore-results-title">Explore cafes</h2>
          </div>
          <button
            className="explore-clear-button"
            disabled={!hasFilters}
            onClick={clearFilters}
            type="button"
          >
            <X size={14} /> Clear filters
          </button>
        </div>
        <div className="explore-results-meta">
          <p aria-live="polite">
            Showing {filteredCafes.length} sample {filteredCafes.length === 1 ? 'cafe' : 'cafes'}
          </p>
          <p className="explore-data-note">
            Sample prices, facilities, and atmospheres are illustrative—not venue-verified.
          </p>
        </div>

        {filteredCafes.length > 0 ? (
          <div className="cafe-grid explore-cafe-grid">
            {filteredCafes.map((cafe, index) => (
              <CafeCard
                cafe={cafe}
                index={index}
                isFavorite={favorites.includes(cafe.id)}
                key={cafe.id}
                onFavoriteToggle={onFavoriteToggle}
                onViewDetails={onViewDetails}
                variant="explore"
              />
            ))}
          </div>
        ) : (
          <div className="empty-state explore-empty-state">
            <span className="empty-state-icon"><Coffee size={19} /></span>
            <h3>No cafes match those filters.</h3>
            <p>Try another mode, neighbourhood, budget, facility, or atmosphere.</p>
            <button className="button button-dark" onClick={clearFilters} type="button">
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

export default ExploreCafesPage
