// inquiry api calls
import { apiRequest } from '../api/client'

// a renter asks about a listing: { listing, message }
export const createInquiry = async (inquiryData) => {
  return apiRequest('/inquiries', { method: 'POST', body: inquiryData })
}

// the logged in renter's inquiries, with listing { title, area } and landlord { name, phone }: { items }
export const getSentInquiries = async () => {
  return apiRequest('/inquiries/sent')
}

// inquiries on the logged in landlord's places, with listing { title, area } and renter { name, phone, email }: { items }
export const getReceivedInquiries = async () => {
  return apiRequest('/inquiries/received')
}

// one inquiry, for its renter or landlord
export const getInquiryById = async (id) => {
  return apiRequest(`/inquiries/${id}`)
}

// renter sends { message } while it is new, landlord sends { status }
export const updateInquiry = async (id, inquiryData) => {
  return apiRequest(`/inquiries/${id}`, { method: 'PATCH', body: inquiryData })
}

// only the renter who sent it
export const deleteInquiry = async (id) => {
  return apiRequest(`/inquiries/${id}`, { method: 'DELETE' })
}
