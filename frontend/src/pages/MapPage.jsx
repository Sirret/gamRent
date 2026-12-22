import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, ZoomControl, useMap, useMapEvents } from 'react-leaflet'
import { getListings } from '../services/listingService'
import { TILE_URL, ATTRIBUTION, MAP_CENTER, MAP_ZOOM, priceIcon } from '../utils/map'
import { formatDalasi, photoUrl } from '../utils/format'
import areas from '../utils/areas'
import Field from '../components/Field'
import AreaField from '../components/AreaField'
import Button from '../components/Button'
import Alert from '../components/Alert'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'
import Icon from '../components/Icon'

const maxPrices = [5000, 10000, 15000, 25000, 50000]

const priceOptions = (
  <>
    <option value="">Any price</option>
    {maxPrices.map((price) => (
      <option key={price} value={price}>Up to {formatDalasi(price)}</option>
    ))}
  </>
)

// round floating dropdown on top of the map (phone)
const floatingSelect = 'min-h-touch rounded-full bg-surface px-4 font-bold shadow-pin'

// moves the map to the selected place
function PanTo({ lat, lng }) {
  const map = useMap()
  useEffect(() => {
    map.panTo([lat, lng])
  }, [map, lat, lng])
  return null
}

// tapping an empty part of the map closes the selected card
function MapClick({ onClick }) {
  useMapEvents({ click: onClick })
  return null
}

function MapPage() {
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [area, setArea] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    getListings({ limit: 50 })
      .then((data) => setListings(data.items))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const shown = listings.filter(
    (listing) => (!area || listing.area === area) && (!maxPrice || listing.pricePerMonth <= Number(maxPrice))
  )
  const selected = shown.find((listing) => listing._id === selectedId)

  const clearFilters = () => {
    setArea('')
    setMaxPrice('')
  }

  return (
    <div className="flex min-h-0 flex-1">
      {/* laptop: list beside the map */}
      <aside className="hidden w-map-list shrink-0 flex-col overflow-y-auto border-r border-line bg-surface lg:flex">
        <div className="flex flex-col gap-4 p-6">
          <h1 className="heading-page">Map</h1>
          {!loading && !error && (
            <p className="lead">{shown.length} available places · tap a price to see the place</p>
          )}
          <div className="grid grid-cols-2 gap-3">
            <AreaField value={area} onChange={(e) => setArea(e.target.value)} />
            <Field label="Max price" as="select" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}>
              {priceOptions}
            </Field>
          </div>
        </div>

        {!loading && !error && shown.length === 0 && (
          <EmptyState title="No places match" message="Try another area or price.">
            <Button variant="secondary" onClick={clearFilters}>Clear filters</Button>
          </EmptyState>
        )}

        <ul>
          {shown.map((listing) => {
            const isSelected = listing._id === selectedId
            const photo = listing.photos && listing.photos[0]
            return (
              <li key={listing._id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(listing._id)}
                  className={`flex w-full gap-3 border-t border-line px-6 py-3 text-left transition-press hover:bg-sand-2 ${isSelected ? 'bg-sand-2' : ''}`}
                >
                  {photo ? (
                    <img src={photoUrl(photo.url)} alt="" className="h-thumb-h w-thumb-w shrink-0 rounded-sm object-cover" />
                  ) : (
                    <span className="h-thumb-h w-thumb-w shrink-0 rounded-sm bg-sand" />
                  )}
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="eyebrow">{listing.area}</span>
                    <span className="line-clamp-2 font-bold">{listing.title}</span>
                    <span className="font-bold text-clay">{formatDalasi(listing.pricePerMonth)}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </aside>

      <div className="relative min-h-0 flex-1">
        <h1 className="sr-only lg:hidden">Map</h1>

        <MapContainer center={MAP_CENTER} zoom={MAP_ZOOM} zoomControl={false} className="size-full">
          <TileLayer url={TILE_URL} attribution={ATTRIBUTION} />
          <ZoomControl position="topright" />
          <MapClick onClick={() => setSelectedId(null)} />
          {shown.map((listing) => (
            <Marker
              key={listing._id}
              position={[listing.location.lat, listing.location.lng]}
              icon={priceIcon(listing.pricePerMonth, listing._id === selectedId)}
              zIndexOffset={listing._id === selectedId ? 1000 : 0}
              eventHandlers={{ click: () => setSelectedId(listing._id) }}
            />
          ))}
          {selected && <PanTo lat={selected.location.lat} lng={selected.location.lng} />}
        </MapContainer>

        {/* phone: filters float on the map */}
        <div className="absolute top-3 left-3 z-1000 flex gap-2 lg:hidden">
          <select aria-label="Area" value={area} onChange={(e) => setArea(e.target.value)} className={floatingSelect}>
            <option value="">Any area</option>
            {areas.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
          <select aria-label="Max price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className={floatingSelect}>
            {priceOptions}
          </select>
        </div>

        {loading && (
          <div className="absolute inset-x-0 top-20 z-1000 flex justify-center lg:top-6">
            <span className="rounded-full bg-surface p-3 shadow-pin"><Loading /></span>
          </div>
        )}

        {error && (
          <div className="absolute inset-x-3 top-20 z-1000 lg:inset-x-6 lg:top-6">
            <Alert kind="error" title="Could not load places" message={error} />
          </div>
        )}

        {selected && (
          <div className="absolute inset-x-3 bottom-8 z-1000 flex overflow-hidden rounded-lg bg-surface shadow-float motion-safe:animate-fade-in lg:inset-x-auto lg:right-6 lg:bottom-6 lg:w-map-card lg:flex-col">
            {selected.photos && selected.photos[0] ? (
              <img
                src={photoUrl(selected.photos[0].url)}
                alt={`${selected.title}, photo 1 of ${selected.photos.length}`}
                className="size-map-card-thumb shrink-0 object-cover lg:h-map-card-photo lg:w-full"
              />
            ) : (
              <span className="size-map-card-thumb shrink-0 bg-sand lg:h-map-card-photo lg:w-full" />
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-1 p-4">
              <div className="flex items-start justify-between gap-2">
                <span className="eyebrow">{selected.area}</span>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setSelectedId(null)}
                  className="inline-flex size-touch shrink-0 items-center justify-center rounded-sm text-muted transition-press hover:text-ink"
                >
                  <Icon name="close" />
                </button>
              </div>
              <p className="line-clamp-2 font-bold">{selected.title}</p>
              <p>
                <span className="font-bold text-clay">{formatDalasi(selected.pricePerMonth)}</span>
                <span className="text-sm text-muted"> / month</span>
              </p>
              <div className="hidden pt-2 lg:block">
                <Button to={`/listings/${selected._id}`} className="w-full">View place</Button>
              </div>
              <Link to={`/listings/${selected._id}`} className="text-link lg:hidden">View place</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MapPage
