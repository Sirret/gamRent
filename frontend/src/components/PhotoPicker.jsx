import { useEffect, useMemo, useState } from 'react'
import Icon from './Icon'

// same limits as the backend upload
const MAX_PHOTOS = 6
const MAX_BYTES = 5 * 1024 * 1024
const TYPES = ['image/jpeg', 'image/png', 'image/webp']

// existing = photos already saved ({ url, publicId }), files = new File objects
function PhotoPicker({ existing = [], files, onAddFiles, onRemoveExisting, onRemoveFile }) {
  const [error, setError] = useState('')
  const total = existing.length + files.length

  // preview links for the new files, freed when the files change
  const previews = useMemo(() => files.map((file) => URL.createObjectURL(file)), [files])
  useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews])

  const addFiles = (fileList) => {
    const picked = Array.from(fileList)
    const good = picked.filter((file) => TYPES.includes(file.type) && file.size <= MAX_BYTES)
    const room = MAX_PHOTOS - total
    if (good.length < picked.length) setError('Some photos were skipped: use jpg, png or webp up to 5 MB.')
    else if (good.length > room) setError(`Only ${MAX_PHOTOS} photos in total.`)
    else setError('')
    if (room > 0) onAddFiles(good.slice(0, room))
  }

  const handleDrop = (e) => {
    e.preventDefault()
    addFiles(e.dataTransfer.files)
  }

  const thumbs = [
    ...existing.map((photo) => ({ key: photo.publicId, src: photo.url, remove: () => onRemoveExisting(photo.publicId) })),
    ...files.map((file, i) => ({ key: `${file.name}-${i}`, src: previews[i], remove: () => onRemoveFile(i) })),
  ]

  return (
    <div className="flex flex-col gap-4">
      {total < MAX_PHOTOS && (
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-line-strong p-8 text-center transition-press hover:border-ink"
        >
          <input
            type="file"
            accept={TYPES.join(',')}
            multiple
            onChange={(e) => {
              addFiles(e.target.files)
              e.target.value = ''
            }}
            className="sr-only"
          />
          <span className="font-bold">Drop photos here or choose files</span>
          <span className="text-sm text-muted">Up to 6 photos, 5 MB each, jpg, png or webp</span>
        </label>
      )}

      {error && <p className="text-sm text-danger">{error}</p>}

      {thumbs.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {thumbs.map((thumb, i) => (
            <li key={thumb.key} className="relative aspect-4/3 overflow-hidden rounded-sm bg-sand">
              <img src={thumb.src} alt={`Photo ${i + 1}`} className="size-full object-cover" />
              <button
                type="button"
                aria-label={`Remove photo ${i + 1}`}
                onClick={thumb.remove}
                className="absolute top-2 right-2 inline-flex size-touch items-center justify-center rounded-full bg-surface shadow-pin"
              >
                <Icon name="close" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default PhotoPicker
