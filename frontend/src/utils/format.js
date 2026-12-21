// money and photo helpers used across the site

// 14000 -> "D14,000"
export const formatDalasi = (amount) => 'D' + Number(amount).toLocaleString('en-GB')

// asks cloudinary for a 4:3 photo at a set size instead of the full upload
export const photoUrl = (url) => url.replace('/upload/', '/upload/c_fill,w_800,h_600/')
