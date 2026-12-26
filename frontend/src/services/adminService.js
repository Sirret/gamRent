// admin api calls
import { apiRequest } from '../api/client'

// every listing in any status, with owner { name, email }
// filters: page, limit; returns { items, page, pages, total }
// deleting a listing uses deleteListing from listingService
export const getAllListings = async (filters = {}) => {
  const query = new URLSearchParams(filters).toString()
  return apiRequest(`/admin/listings${query ? `?${query}` : ''}`)
}
