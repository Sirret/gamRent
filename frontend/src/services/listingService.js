// listing api calls
import { apiRequest } from '../api/client'

// filters: q, area, minPrice, maxPrice, bedrooms, page, limit
// returns { items, page, pages, total }
export const getListings = async (filters = {}) => {
  const query = new URLSearchParams(filters).toString()
  return apiRequest(`/listings${query ? `?${query}` : ''}`)
}

// one listing with owner { name, phone }
export const getListingById = async (id) => {
  return apiRequest(`/listings/${id}`)
}

// the logged in landlord's own listings, taken ones too: { items }
export const getMyListings = async () => {
  return apiRequest('/listings/mine')
}

// listingData is FormData because it carries photos
export const createListing = async (listingData) => {
  return apiRequest('/listings', { method: 'POST', body: listingData })
}

// listingData is FormData (with photos) or a plain object, e.g. { status: 'taken' }
export const updateListing = async (id, listingData) => {
  return apiRequest(`/listings/${id}`, { method: 'PATCH', body: listingData })
}

export const deleteListing = async (id) => {
  return apiRequest(`/listings/${id}`, { method: 'DELETE' })
}
