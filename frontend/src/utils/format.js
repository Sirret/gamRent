// money and photo helpers used across the site

// 14000 -> "D14,000"
export const formatDalasi = (amount) => 'D' + Number(amount).toLocaleString('en-GB')

// "1 photo", "2 photos"
export const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`

// 0 bedrooms reads "Studio", 0 bathrooms reads "Shared bathroom"
export const bedroomsLabel = (count) => (count === 0 ? 'Studio' : plural(count, 'bedroom'))
export const bathroomsLabel = (count) => (count === 0 ? 'Shared bathroom' : plural(count, 'bathroom'))

// date from the api -> "14 Dec"
export const formatDate = (date) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

// "Fatou Jallow" -> "FJ"
export const initials = (name) =>
  name.split(' ').filter(Boolean).slice(0, 2).map((word) => word[0].toUpperCase()).join('')

// asks cloudinary for a 4:3 photo at a set size instead of the full upload
export const photoUrl = (url) => url.replace('/upload/', '/upload/c_fill,w_800,h_600/')
