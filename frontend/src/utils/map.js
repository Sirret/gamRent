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

// price pill for the map page; selected is ink
export const priceIcon = (price, selected) =>
  L.divIcon({
    className: '',
    iconSize: null,
    html: `<span class="inline-block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border-2 px-3 py-2 text-sm font-bold shadow-pin ${
      selected ? 'border-ink bg-ink text-paper' : 'border-clay bg-surface text-ink'
    }">${formatDalasi(price)}</span>`,
  })
