import {
  ArrowLeft,
  ArrowUpRight,
  Clock3,
  Heart,
  MapPin,
  Navigation,
} from 'lucide-react'
import StudyScore from './StudyScore.jsx'
import useImageStatus from '../hooks/useImageStatus.js'

function CafeDetailsPage({
  cafe,
  isFavorite,
  onFavoriteToggle,
  onNavigate,
}) {
  const { status: imageStatus, markLoaded, markError } = useImageStatus()

  const navigate = (event, path) => {
    event.preventDefault()
    onNavigate(path)
  }

  if (!cafe) {
    return (
      <section className="detail-not-found section-wrap" id="cafe-detail-top">
        <span className="eyebrow">SAMPLE LISTING NOT FOUND</span>
        <h1>This cafe isn’t in the sample collection.</h1>
        <p>Browse the current sample cafes to find another place to explore.</p>
        <a
          className="button button-dark"
          href="/explore"
          onClick={(event) => navigate(event, '/explore')}
        >
          <ArrowLeft size={16} /> Back to Explore
        </a>
      </section>
    )
  }

  const coordinates = cafe.sampleCoordinates
  const directionsUrl = coordinates
    ? `https://www.openstreetmap.org/directions?to=${encodeURIComponent(coordinates.join(','))}`
    : null

  return (
    <div className="cafe-detail-page" id="cafe-detail-top">
      <nav aria-label="Breadcrumb" className="detail-breadcrumb section-wrap">
        <a href="/" onClick={(event) => navigate(event, '/')}>Home</a>
        <span aria-hidden="true">/</span>
        <a href="/explore" onClick={(event) => navigate(event, '/explore')}>Explore cafes</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{cafe.name}</span>
      </nav>

      <section className="detail-hero section-wrap">
        <div className="detail-hero-copy">
          <span className="eyebrow">FICTIONAL SAMPLE CAFE · {cafe.district.toUpperCase()}</span>
          <h1>{cafe.name}</h1>
          <p className="detail-description">{cafe.description}</p>
          <span className="detail-location-line">
            <MapPin size={16} strokeWidth={1.8} />
            {cafe.neighborhood}, {cafe.district}, Kathmandu Valley
          </span>
          <div className="detail-price-block">
            <span>Sample estimated spend</span>
            <strong>{cafe.price}</strong>
            <small>Illustrative range · not venue-verified</small>
          </div>
          <button
            aria-pressed={isFavorite}
            className={`detail-save-button${isFavorite ? ' is-favorite' : ''}`}
            onClick={() => onFavoriteToggle(cafe.id)}
            type="button"
          >
            <Heart fill={isFavorite ? 'currentColor' : 'none'} size={17} />
            {isFavorite ? 'Saved to favorites' : 'Save this cafe'}
          </button>
        </div>

        <div aria-busy={imageStatus === 'loading'} className="detail-photo-frame">
          {imageStatus === 'error' ? (
            <div
              aria-label={`Sample photo unavailable: ${cafe.imageAlt}`}
              className="detail-photo-fallback"
              role="img"
            >
              <span>CF</span>
              <p>Sample cafe photo unavailable</p>
            </div>
          ) : (
            <>
              {imageStatus === 'loading' && (
                <div aria-live="polite" className="detail-photo-loading">
                  Loading sample photo…
                </div>
              )}
              <img
                alt={cafe.imageAlt}
                className={`detail-photo${imageStatus === 'loaded' ? ' is-loaded' : ''}`}
                fetchPriority="high"
                onError={markError}
                onLoad={markLoaded}
                src={cafe.image}
              />
            </>
          )}
          <span className="detail-photo-label">SAMPLE PHOTO</span>
        </div>
      </section>

      <section aria-label="Sample address, hours and amenities" className="detail-information section-wrap">
        <div className="detail-amenities">
          <span className="eyebrow">A FEW DETAILS</span>
          <h2>What this sample includes.</h2>
          <p className="detail-sample-disclaimer">
            This fictional listing is for layout preview only. No details below
            are verified information about a real venue.
          </p>

          <StudyScore cafe={cafe} />

          <div className="detail-amenity-status">
            <section className="amenity-status-card">
              <h3>Marked available · sample</h3>
              {cafe.amenities.sampleAvailable.length > 0 ? (
                <ul className="amenity-chip-list">
                  {cafe.amenities.sampleAvailable.map((amenity) => (
                    <li className="amenity-chip" key={amenity}>{amenity}</li>
                  ))}
                </ul>
              ) : (
                <p>None listed in this sample record.</p>
              )}
            </section>
            <section className="amenity-status-card amenity-status-unknown">
              <h3>Unknown · sample</h3>
              {cafe.amenities.unknown.length > 0 ? (
                <ul className="amenity-plain-list">
                  {cafe.amenities.unknown.map((amenity) => (
                    <li key={amenity}>{amenity}</li>
                  ))}
                </ul>
              ) : (
                <p>None marked unknown in this sample record.</p>
              )}
            </section>
            <section className="amenity-status-card amenity-status-unavailable">
              <h3>Unavailable · sample</h3>
              {cafe.amenities.unavailable.length > 0 ? (
                <ul className="amenity-plain-list">
                  {cafe.amenities.unavailable.map((amenity) => (
                    <li key={amenity}>{amenity}</li>
                  ))}
                </ul>
              ) : (
                <p>None marked unavailable in this sample record.</p>
              )}
            </section>
          </div>
        </div>

        <aside className="detail-facts">
          <section className="detail-fact-card">
            <span className="detail-fact-icon"><MapPin size={17} /></span>
            <div>
              <h3>Sample address area</h3>
              <p>{cafe.neighborhood}, {cafe.district}, Kathmandu Valley, Nepal</p>
              <small>Street address: {getAddressStatus(cafe.address.street)}</small>
            </div>
          </section>
          <section className="detail-fact-card">
            <span className="detail-fact-icon"><Clock3 size={17} /></span>
            <div>
              <h3>Sample hours</h3>
              <p>
                {cafe.hours.status === 'unavailable'
                  ? 'Unavailable in this sample record.'
                  : cafe.hours.status === 'sample'
                    ? cafe.hours.schedule
                    : 'Unknown—not supplied.'}
              </p>
              <small>Hours are not verified venue information.</small>
            </div>
          </section>
          <section className="detail-directions-card">
            <span className="detail-fact-icon"><Navigation size={17} /></span>
            <h3>Directions</h3>
            <p>
              The destination is an approximate sample pin, not a real cafe
              address. Check the location before travelling.
            </p>
            {directionsUrl ? (
              <a href={directionsUrl} rel="noopener noreferrer" target="_blank">
                Open directions in OpenStreetMap <ArrowUpRight size={15} />
              </a>
            ) : (
              <span className="directions-unavailable">
                Directions unavailable: no sample coordinates.
              </span>
            )}
          </section>
        </aside>
      </section>

      <div className="detail-back-row section-wrap">
        <a href="/explore" onClick={(event) => navigate(event, '/explore')}>
          <ArrowLeft size={15} /> Back to all cafes
        </a>
      </div>
    </div>
  )
}

function getAddressStatus(street) {
  if (street.status === 'sample' && street.value) return `${street.value} (sample)`
  if (street.status === 'unavailable') return 'Unavailable in this sample record.'
  return 'Unknown—not supplied.'
}

export default CafeDetailsPage
