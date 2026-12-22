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
