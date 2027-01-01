import { ArrowDown, ArrowRight, BookOpen, Coffee, MapPin, Search } from 'lucide-react'
import useImageStatus from '../hooks/useImageStatus.js'

const locations = ['Valley', 'Kathmandu', 'Lalitpur', 'Bhaktapur']

function Hero({ query, location, onQueryChange, onLocationChange, onSearch }) {
  const { status: imageStatus, markLoaded, markError } = useImageStatus()

  return (
    <section className="hero-section section-wrap" id="home">
      <div className="hero-copy">
        <h1>Find Your<br /><em>Perfect Cafe.</em></h1>
        <p className="hero-description">Discover cafes in Kathmandu Valley.</p>
        <form className="search-panel" onSubmit={onSearch}>
          <label className="search-field">
            <Search aria-hidden="true" size={19} strokeWidth={1.8} />
            <span className="sr-only">Search cafes</span>
            <input
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search cafes"
              value={query}
            />
          </label>
          <label className="location-field">
            <MapPin aria-hidden="true" size={18} strokeWidth={1.8} />
            <span className="sr-only">Choose a location</span>
            <select
              onChange={(event) => onLocationChange(event.target.value)}
              value={location}
            >
              {locations.map((place) => <option key={place}>{place}</option>)}
            </select>
          </label>
          <button aria-label="Search cafes" className="search-submit" type="submit">
            <span>Find cafes</span><ArrowRight size={18} />
          </button>
        </form>
        <div className="hero-footnote">
          <span className="avatar-stack" aria-hidden="true">
            <span><Coffee size={11} /></span>
            <span><BookOpen size={11} /></span>
            <span><MapPin size={11} /></span>
          </span>

        </div>
      </div>

      <div className="hero-visual">
        <div aria-busy={imageStatus === 'loading'} className="hero-photo-frame">
          {imageStatus === 'error' ? (
            <div
              aria-label="Sample cafe interior photo unavailable"
              className="hero-image-fallback"
              role="img"
            >
              <span>Find your own little corner.</span>
            </div>
          ) : (
            <>
              {imageStatus === 'loading' && (
                <div className="hero-image-loading" role="status">
                  Loading sample cafe photo…
                </div>
              )}
              <img
                alt="A welcoming cafe interior filled with warm natural light"
                className={`hero-photo${imageStatus === 'loaded' ? ' is-loaded' : ''}`}
                fetchPriority="high"
                onError={markError}
                onLoad={markLoaded}
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=90"
              />
            </>
          )}
          <div className="photo-wash" />
          <div className="photo-caption">
          </div>
        </div>
      </div>

      <a aria-label="Scroll to discover cafes" className="scroll-cue" href="#discover">
        <ArrowDown size={15} /> SCROLL DOWN
      </a>
    </section>
  )
}

export default Hero
