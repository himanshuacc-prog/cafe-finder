import { useEffect, useMemo, useState } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const valleyCenter = [27.7, 85.34]

const cafeMarkerIcon = L.divIcon({
  className: 'cafe-map-marker',
  html: '<span class="cafe-map-marker-dot"></span>',
  iconSize: [26, 34],
  iconAnchor: [13, 31],
  popupAnchor: [0, -30],
})

function hasSampleCoordinates(cafe) {
  return (
    Array.isArray(cafe.sampleCoordinates) &&
    cafe.sampleCoordinates.length === 2 &&
    cafe.sampleCoordinates.every(Number.isFinite)
  )
}

function FitCafeBounds({ cafes }) {
  const map = useMap()

  useEffect(() => {
    if (cafes.length === 0) {
      map.setView(valleyCenter, 11, { animate: false })
      return
    }

    if (cafes.length === 1) {
      map.setView(cafes[0].sampleCoordinates, 14, { animate: false })
      return
    }

    map.fitBounds(
      cafes.map((cafe) => cafe.sampleCoordinates),
      { padding: [36, 36], maxZoom: 13, animate: false },
    )
  }, [cafes, map])

  return null
}

function ExploreCafeMap({ cafes }) {
  const [tileError, setTileError] = useState(false)
  const mappedCafes = useMemo(
    () => cafes.filter(hasSampleCoordinates),
    [cafes],
  )

  return (
    <section aria-labelledby="explore-map-title" className="explore-map-section section-wrap">
      <div className="explore-map-heading">
        <div>
          <span className="eyebrow">GET A FEEL FOR THE VALLEY</span>
          <h2 id="explore-map-title">Find your bearings.</h2>
        </div>
        <span className="explore-map-count">
          {mappedCafes.length} sample {mappedCafes.length === 1 ? 'pin' : 'pins'}
        </span>
      </div>

      <div
        aria-label="Map of approximate sample cafe locations across Kathmandu Valley"
        className="explore-map-frame"
        role="region"
      >
        <MapContainer
          center={valleyCenter}
          className="explore-map"
          maxZoom={18}
          minZoom={10}
          scrollWheelZoom={false}
          zoom={11}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>'
            eventHandlers={{
              tileerror: () => setTileError(true),
            }}
            keepBuffer={0}
            maxZoom={19}
            updateWhenIdle
            updateWhenZooming={false}
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <FitCafeBounds cafes={mappedCafes} />
          {mappedCafes.map((cafe) => (
            <Marker
              key={cafe.id}
              icon={cafeMarkerIcon}
              position={cafe.sampleCoordinates}
              title={`Sample location for ${cafe.name}`}
            >
              <Popup>
                <div className="cafe-map-popup">
                  <strong>{cafe.name}</strong>
                  <span>{cafe.neighborhood}, {cafe.district}</span>
                  <small>Illustrative sample location—not an exact venue pin.</small>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="explore-map-caption">
        <p>
          Pins are approximate sample locations and follow the current search
          and filters. They do not identify real cafe addresses.
        </p>
        {tileError && (
          <p className="explore-map-error" role="status">
            Some map tiles could not load. The sample cafe list is still available below.
          </p>
        )}
      </div>
    </section>
  )
}

export default ExploreCafeMap
