// listing api calls
import { apiRequest } from '../api/client'

// filters: q, area, minPrice, maxPrice, bedrooms, page, limit
// returns { items, page, pages, total }
export const getListings = async (filters = {}) => {
  const query = new URLSearchParams(filters).toString()
  return apiRequest(`/listings${query ? `?${query}` : ''}`)
}
