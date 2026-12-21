// base api url and fetch helper that adds the token
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// body can be a plain object (sent as json) or FormData (photo uploads)
// errors from the api come back as { message } and are thrown as Error
export const apiRequest = async (path, options = {}) => {
  const token = localStorage.getItem('token')
  const headers = { ...options.headers }
  let body = options.body

  if (body && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
    body = JSON.stringify(body)
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const res = await fetch(`${API_URL}${path}`, { ...options, headers, body })
  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    const error = new Error(data.message || 'Something went wrong, please try again')
    error.status = res.status
    throw error
  }

  return data
}
