import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
import { TILE_URL, ATTRIBUTION, MAP_CENTER, MAP_ZOOM, LISTING_ZOOM, pinIcon } from '../utils/map'

// clicking the map gives back { lat, lng }
function PickPoint({ onPick }) {
  useMapEvents({ click: (e) => onPick({ lat: e.latlng.lat, lng: e.latlng.lng }) })
  return null
}

// small map with one pin; scrolling the page does not zoom it
// with onPick (listing form) clicking the map moves the pin
function MiniMap({ location, onPick }) {
  const position = location ? [location.lat, location.lng] : null

  return (
    <div className="flex flex-col gap-3">
      <div className="h-minimap overflow-hidden rounded-lg border border-line-strong lg:h-minimap-lg">
        <MapContainer
          center={position || MAP_CENTER}
          zoom={position ? LISTING_ZOOM : MAP_ZOOM}
          scrollWheelZoom={false}
          className="size-full"
        >
          <TileLayer url={TILE_URL} attribution={ATTRIBUTION} />
          {onPick && <PickPoint onPick={onPick} />}
          {position && <Marker position={position} icon={pinIcon} />}
        </MapContainer>
      </div>
      <p className="text-sm text-muted">
        {onPick
          ? 'Click the map where the place is. The right street is enough.'
          : 'The pin shows the street, not the exact door. Ask the landlord for directions.'}
      </p>
    </div>
  )
}

export default MiniMap
