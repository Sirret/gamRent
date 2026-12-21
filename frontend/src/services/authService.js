// auth api calls
import { apiRequest } from '../api/client'

export const registerUser = async (userData) => {
  return apiRequest('/auth/register', { method: 'POST', body: userData })
}

export const loginUser = async (email, password) => {
  return apiRequest('/auth/login', { method: 'POST', body: { email, password } })
}

export const getMe = async () => {
  return apiRequest('/auth/me')
}
