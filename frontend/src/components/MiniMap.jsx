import { MapContainer, TileLayer, Marker } from 'react-leaflet'
import { TILE_URL, ATTRIBUTION, LISTING_ZOOM, pinIcon } from '../utils/map'

// small map with one pin; scrolling the page does not zoom it
function MiniMap({ location }) {
  const position = [location.lat, location.lng]

  return (
    <div className="flex flex-col gap-3">
      <div className="h-minimap overflow-hidden rounded-lg border border-line-strong lg:h-minimap-lg">
        <MapContainer center={position} zoom={LISTING_ZOOM} scrollWheelZoom={false} className="size-full">
          <TileLayer url={TILE_URL} attribution={ATTRIBUTION} />
          <Marker position={position} icon={pinIcon} />
        </MapContainer>
      </div>
      <p className="text-sm text-muted">
        The pin shows the street, not the exact door. Ask the landlord for directions.
      </p>
    </div>
  )
}

export default MiniMap
