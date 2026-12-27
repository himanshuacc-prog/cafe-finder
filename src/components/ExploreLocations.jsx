import { ArrowRight, MoveUpRight } from 'lucide-react'

const locations = [
  {
    name: 'Kathmandu',
    subtitle: 'The city, at your own pace',
    count: 'A valley of possibilities',
    image:
      'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Historic Kathmandu architecture and rooftops',
  },
  {
    name: 'Lalitpur',
    subtitle: 'A little old soul, a lot of new',
    count: 'Find your Patan afternoon',
    image:
      'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Traditional brick architecture in the Kathmandu Valley',
  },
  {
    name: 'Bhaktapur',
    subtitle: 'Take the scenic way around',
    count: 'Make a day of the detour',
    image:
      'https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Historic square and traditional architecture',
  },
]

function ExploreLocations({ onLocationSelect }) {
  return (
    <section className="locations-section section-wrap" id="locations">
      <div className="section-heading location-heading">
        <div>
          <span className="eyebrow">THREE CITIES, COUNTLESS CORNERS</span>
          <h2>Take the scenic route.</h2>
        </div>
        <p>
          From familiar streets to somewhere new, there’s always another
          neighbourhood to get to know.
        </p>
      </div>
      <div className="location-grid">
        {locations.map((place, index) => (
          <button
            aria-label={`Explore cafes in ${place.name}`}
            className={`location-card location-card-${index + 1}`}
            key={place.name}
            onClick={() => onLocationSelect(place.name)}
            type="button"
          >
            <img
              alt={place.imageAlt}
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = 'none'
                event.currentTarget.parentElement?.classList.add('has-fallback')
              }}
              src={place.image}
            />
            <span className="location-shade" />
            <span className="location-card-content">
              <span className="location-count">{place.count}</span>
              <span className="location-name">{place.name}</span>
              <span className="location-subtitle">{place.subtitle}</span>
            </span>
            <span className="location-action" aria-hidden="true">
              <ArrowRight size={18} />
            </span>
            <MoveUpRight className="location-corner-icon" size={17} aria-hidden="true" />
          </button>
        ))}
      </div>
      <p className="location-footnote">
        Three distinct rhythms, all part of one valley.
      </p>
    </section>
  )
}

export default ExploreLocations
