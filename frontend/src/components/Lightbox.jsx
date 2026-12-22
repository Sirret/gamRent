import { useEffect, useRef } from 'react'
import Icon from './Icon'

const roundButton = 'inline-flex size-touch shrink-0 items-center justify-center rounded-full bg-surface text-ink'

// full screen photo viewer; Esc closes, arrow keys move between photos
function Lightbox({ photos, title, index, onChange, onClose }) {
  const dialogRef = useRef(null)
  const count = photos.length

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal()
  }, [])

  const prev = () => onChange((index - 1 + count) % count)
  const next = () => onChange((index + 1) % count)

  const handleKey = (e) => {
    if (e.key === 'ArrowLeft') prev()
    if (e.key === 'ArrowRight') next()
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={handleKey}
      aria-label={`Photos of ${title}`}
      className="m-0 size-full max-h-none max-w-none bg-ink p-0 text-paper"
    >
      <div className="flex h-full flex-col gap-4 p-4">
        <div className="flex items-center justify-between">
          <p className="font-bold">{index + 1} / {count}</p>
          <button type="button" aria-label="Close" onClick={() => dialogRef.current.close()} className={roundButton}>
            <Icon name="close" />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center gap-4">
          {count > 1 && (
            <button type="button" aria-label="Previous photo" onClick={prev} className={roundButton}>
              <Icon name="chevron-left" />
            </button>
          )}
          <img
            src={photos[index].url}
            alt={`${title}, photo ${index + 1} of ${count}`}
            className="max-h-full min-w-0 max-w-full object-contain"
          />
          {count > 1 && (
            <button type="button" aria-label="Next photo" onClick={next} className={roundButton}>
              <Icon name="chevron-right" />
            </button>
          )}
        </div>
      </div>
    </dialog>
  )
}

export default Lightbox
