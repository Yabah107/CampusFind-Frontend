import { useEffect, useRef, useState } from 'react'
import L, { type LeafletMouseEvent } from 'leaflet'
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

export interface CampusCoordinates {
  lat: number
  lng: number
}

interface CampusLocationMapProps {
  initialCenter: CampusCoordinates
  value: CampusCoordinates | null
  onLocationChange: (coordinates: CampusCoordinates) => void
}

interface SearchResult {
  display_name: string
  lat: string
  lon: string
  place_id: number
  type: string
}

const markerIcon = L.divIcon({
  className: 'campus-marker-wrapper',
  html: '<span class="campus-marker"><span></span></span>',
  iconSize: [36, 44],
  iconAnchor: [18, 42],
})

function MapClickHandler({ onSelect }: { onSelect: (coordinates: CampusCoordinates) => void }) {
  useMapEvents({
    click(event: LeafletMouseEvent) {
      onSelect({ lat: event.latlng.lat, lng: event.latlng.lng })
    },
  })

  return null
}

function MapViewport({ target }: { target: CampusCoordinates | null }) {
  const map = useMap()

  useEffect(() => {
    if (target) {
      map.flyTo([target.lat, target.lng], Math.max(map.getZoom(), 16), { duration: 0.6 })
    }
  }, [map, target])

  return null
}

function ZoomControls() {
  const map = useMap()

  return (
    <div className="map-zoom-controls" aria-label="Map zoom controls">
      <button type="button" aria-label="Zoom in" onClick={() => map.zoomIn()}>+</button>
      <button type="button" aria-label="Zoom out" onClick={() => map.zoomOut()}>−</button>
    </div>
  )
}

function LocationMarker({
  value,
  onLocationChange,
}: {
  value: CampusCoordinates
  onLocationChange: (coordinates: CampusCoordinates) => void
}) {
  const marker = useRef<L.Marker>(null)

  return (
    <Marker
      draggable
      icon={markerIcon}
      position={[value.lat, value.lng]}
      ref={marker}
      eventHandlers={{
        dragend: () => {
          const position = marker.current?.getLatLng()
          if (position) onLocationChange({ lat: position.lat, lng: position.lng })
        },
      }}
    />
  )
}

function CampusLocationMap({ initialCenter, value, onLocationChange }: CampusLocationMapProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState('')
  const [locationError, setLocationError] = useState('')

  const searchForPlace = async () => {
    const searchTerm = query.trim()
    if (!searchTerm) {
      setResults([])
      setSearchError('Enter a place or landmark to search.')
      return
    }

    setSearching(true)
    setSearchError('')
    setResults([])
    try {
      const params = new URLSearchParams({
        format: 'jsonv2',
        limit: '5',
        q: searchTerm,
        viewbox: `${initialCenter.lng - 0.1},${initialCenter.lat + 0.1},${initialCenter.lng + 0.1},${initialCenter.lat - 0.1}`,
        bounded: '0',
      })
      const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`)
      if (!response.ok) {
        throw new Error(`Location search returned ${response.status}.`)
      }
      const places = await response.json() as SearchResult[]
      if (places.length === 0) {
        setSearchError('No matching places found. Try a nearby landmark or a different search.')
      } else {
        setResults(places)
      }
    } catch (error) {
      setSearchError(
        error instanceof Error
          ? `${error.message} Please try again.`
          : 'Location search failed. Please try again.',
      )
    } finally {
      setSearching(false)
    }
  }

  const selectSearchResult = (place: SearchResult) => {
    onLocationChange({ lat: Number(place.lat), lng: Number(place.lon) })
    setQuery(place.display_name)
    setResults([])
    setSearchError('')
  }

  const useCurrentLocation = () => {
    setLocationError('')
    if (!navigator.geolocation) {
      setLocationError('Your browser does not support location access.')
      return
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        onLocationChange({ lat: coords.latitude, lng: coords.longitude })
        setLocationError('')
      },
      (error) => {
        const message = error.code === error.PERMISSION_DENIED
          ? 'Location permission was denied. You can still select a point on the map.'
          : error.code === error.POSITION_UNAVAILABLE
            ? 'Your current location could not be determined.'
            : 'Location request timed out. Please try again.'
        setLocationError(message)
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    )
  }

  return (
    <div className="campus-map">
      <div className="map-search" role="search">
        <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></svg>
        <input
          aria-label="Search for a place or landmark"
          name="location"
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              void searchForPlace()
            }
          }}
          onChange={(event) => {
            setQuery(event.target.value)
            setSearchError('')
            setResults([])
          }}
          placeholder="Search a place or landmark"
          value={query}
        />
        <button disabled={searching} onClick={() => { void searchForPlace() }} type="button">
          {searching ? 'Searching…' : 'Search'}
        </button>
      </div>
      {searchError && <p className="map-message map-error-message" role="status">{searchError}</p>}
      {results.length > 0 && (
        <ul className="map-search-results" aria-label="Location search results">
          {results.map((place) => (
            <li key={place.place_id}>
              <button type="button" onClick={() => selectSearchResult(place)}>
                <span className="result-pin" aria-hidden="true">⌖</span>
                <span>
                  <strong>{place.display_name.split(',')[0]}</strong>
                  <small>{place.display_name}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="map-canvas" aria-label="Interactive map for selecting a business location" role="region">
        <MapContainer
          center={[initialCenter.lat, initialCenter.lng]}
          zoom={15}
          scrollWheelZoom
          zoomControl={false}
          attributionControl
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapClickHandler onSelect={onLocationChange} />
          <MapViewport target={value} />
          <ZoomControls />
          {value && <LocationMarker value={value} onLocationChange={onLocationChange} />}
        </MapContainer>
        <button className="current-location-button" type="button" onClick={useCurrentLocation}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3" /></svg>
          Use my current location
        </button>
      </div>
      {locationError && <p className="map-message map-error-message" role="status">{locationError}</p>}
      <p className="map-help">Drag the pin to fine-tune its position. Map data © OpenStreetMap contributors.</p>
    </div>
  )
}

export default CampusLocationMap
