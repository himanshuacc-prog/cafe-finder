import { ArrowUpRight, Heart, MapPin } from 'lucide-react'
import StudyScore from './StudyScore.jsx'
import useImageStatus from '../hooks/useImageStatus.js'

function CafeCard({
  cafe,
  index,
  isFavorite,
  onFavoriteToggle,
  onViewDetails,
  variant = 'featured',
}) {
  const { status: imageStatus, markLoaded, markError } = useImageStatus(0)

  return (
    <article
      className={`cafe-card${variant === 'explore' ? ' cafe-card-explore' : ''}`}
      style={{ '--card-index': index }}
    >
      <div aria-busy={imageStatus === 'loading'} className="cafe-image-wrap">
        {imageStatus === 'error' ? (
          <div aria-label={`Sample photo unavailable: ${cafe.imageAlt}`} className="image-fallback" role="img">
            <span className="fallback-mark">CF</span>
            <span>Local places, lovely spaces</span>
          </div>
        ) : (
          <>
            {imageStatus === 'loading' && (
              <div className="cafe-image-loading" role="status">
                Loading sample photo…
              </div>
            )}
            <img
              alt={cafe.imageAlt}
              className={`cafe-image${imageStatus === 'loaded' ? ' is-loaded' : ''}`}
              loading="lazy"
              onError={markError}
              onLoad={markLoaded}
              src={cafe.image}
            />
          </>
        )}
        <button
          aria-label={`${isFavorite ? 'Remove' : 'Add'} ${cafe.name} ${isFavorite ? 'from' : 'to'} favorites`}
          aria-pressed={isFavorite}
          className={`favorite-button${isFavorite ? ' is-favorite' : ''}`}
          onClick={() => onFavoriteToggle(cafe.id)}
          type="button"
        >
          <Heart fill={isFavorite ? 'currentColor' : 'none'} size={18} />
        </button>
        <span className="sample-label">SAMPLE</span>
      </div>
      <div className="cafe-card-content">
        <div className="cafe-card-topline">
          <span className="cafe-location">
            <MapPin size={13} strokeWidth={1.8} />
            {cafe.neighborhood}, {cafe.district}
          </span>
          <span className="cafe-price">{cafe.price}</span>
        </div>
        <h3>{cafe.name}</h3>
        <p className="cafe-description">{cafe.description}</p>
        <StudyScore cafe={cafe} compact />
        {variant === 'explore' && (
          <div aria-label="Sample atmosphere tags" className="explore-atmosphere-list">
            {cafe.atmosphere.map((tag) => (
              <span className="cafe-tag" key={tag}>{tag}</span>
            ))}
          </div>
        )}
        <div className="cafe-card-bottom">
          {variant === 'explore' ? (
            <div className="explore-card-facilities">
              <span>Sample facilities</span>
              <div className="tag-list">
                {cafe.amenities.sampleAvailable.map((item) => (
                  <span className="cafe-tag" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ) : (
            <div className="tag-list">
              {cafe.categories.slice(0, 2).map((tag) => (
                <span className="cafe-tag" key={tag}>{tag}</span>
              ))}
            </div>
          )}
          <button
            className="details-link"
            onClick={() => onViewDetails(cafe)}
            type="button"
          >
            Details <ArrowUpRight size={15} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </article>
  )
}

export default CafeCard
