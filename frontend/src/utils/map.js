// map settings and markers shared by the mini map and the map page
import L from 'leaflet'
import { PIN_PATH, HOUSE_PATH } from './pin'
import { formatDalasi } from './format'

export const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
export const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

// the coast around Serrekunda, where most places are
export const MAP_CENTER = [13.44, -16.68]
export const MAP_ZOOM = 12
export const LISTING_ZOOM = 15

// leaflet needs the marker size in pixels
const PIN_SIZE = [34, 41]

// single clay pin for one listing
export const pinIcon = L.divIcon({
  className: '',
  iconSize: PIN_SIZE,
  iconAnchor: [PIN_SIZE[0] / 2, PIN_SIZE[1]],
  html: `<svg viewBox="4 2 16 20" width="${PIN_SIZE[0]}" height="${PIN_SIZE[1]}" aria-hidden="true">
    <path class="fill-clay" d="${PIN_PATH}" />
    <path class="fill-surface" d="${HOUSE_PATH}" />
  </svg>`,
})

// leaflet works in pixels: room one price pill takes up, and the gap kept round the edges when fitting places
const PILL_SPACE = { x: 84, y: 40 }
export const FIT_PADDING = [48, 48]

// pill shared by price and group markers on the map page
const pillIcon = (text, colours) =>
  L.divIcon({
    className: '',
    iconSize: null,
    html: `<span class="inline-block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border-2 px-3 py-2 text-sm font-bold shadow-pin ${colours}">${text}</span>`,
  })

// price pill; selected is ink
export const priceIcon = (price, selected) =>
  pillIcon(formatDalasi(price), selected ? 'border-ink bg-ink text-paper' : 'border-clay bg-surface text-ink')

// pill standing in for places too close together to show apart
export const groupIcon = (count) => pillIcon(`${count} places`, 'border-clay bg-clay text-paper')

// puts places whose pills would overlap at this zoom into one group
// each group is anchored on its first place, and a new group only starts a pill's width away from every anchor,
// so pills drawn on the anchors never overlap
export const groupPlaces = (map, places, zoom) => {
  const groups = []
  places.forEach((place) => {
    const point = map.project([place.location.lat, place.location.lng], zoom)
    const near = groups.find(
      (group) => Math.abs(group.point.x - point.x) < PILL_SPACE.x && Math.abs(group.point.y - point.y) < PILL_SPACE.y
    )
    if (near) near.places.push(place)
    else groups.push({ point, places: [place] })
  })
  return groups
}

// the middle of a group of places, where the map zooms to when it is opened
export const groupCentre = (places) => [
  places.reduce((sum, place) => sum + place.location.lat, 0) / places.length,
  places.reduce((sum, place) => sum + place.location.lng, 0) / places.length,
]

// the box around a set of places
export const placeBounds = (places) => L.latLngBounds(places.map((place) => [place.location.lat, place.location.lng]))
