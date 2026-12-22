import { useState } from 'react'
import Icon from './Icon'
import Lightbox from './Lightbox'
import { photoUrl } from '../utils/format'

// laptop: big first photo with two beside it; phone: one photo at a time, swipe for more
function Gallery({ photos, title }) {
  const [openIndex, setOpenIndex] = useState(null)
  const [phoneIndex, setPhoneIndex] = useState(0)
  const count = photos.length

  if (count === 0) {
    return (
      <div className="flex h-gallery-phone items-center justify-center rounded-md bg-sand text-line-strong">
        <Icon name="house" className="size-12" />
      </div>
    )
  }

  const alt = (i) => `${title}, photo ${i + 1} of ${count}`

  // 1 photo fills the grid, 2 sit side by side, 3 or more: first photo is 2 by 2
  let columns = 'grid-cols-3'
  if (count === 2) columns = 'grid-cols-2'
  if (count === 1) columns = 'grid-cols-1'

  const cellClass = (i) => {
    if (i === 0 && count >= 3) return 'col-span-2 row-span-2'
    if (count <= 2) return 'row-span-2'
    return ''
  }

  const handleScroll = (e) => setPhoneIndex(Math.round(e.target.scrollLeft / e.target.clientWidth))

  return (
    <>
      <div className={`hidden grid-rows-gallery gap-3 lg:grid ${columns}`}>
        {photos.slice(0, 3).map((photo, i) => (
          <button
            key={photo.url}
            type="button"
            onClick={() => setOpenIndex(i)}
            className={`relative overflow-hidden rounded-md bg-sand ${cellClass(i)}`}
          >
            <img src={photoUrl(photo.url)} alt={alt(i)} className="size-full object-cover" />
            {i === 2 && count > 3 && (
              <span className="absolute right-3 bottom-3 rounded-md bg-surface px-4 py-2 font-bold text-ink">
                See all {count} photos
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="relative lg:hidden">
        <div onScroll={handleScroll} className="flex snap-x snap-mandatory overflow-x-auto rounded-md">
          {photos.map((photo, i) => (
            <img
              key={photo.url}
              src={photoUrl(photo.url)}
              alt={alt(i)}
              className="h-gallery-phone w-full shrink-0 snap-center object-cover"
            />
          ))}
        </div>
        {count > 1 && (
          <span className="absolute right-3 bottom-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold text-paper">
            {phoneIndex + 1} / {count}
          </span>
        )}
      </div>

      {openIndex !== null && (
        <Lightbox
          photos={photos}
          title={title}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  )
}

export default Gallery
