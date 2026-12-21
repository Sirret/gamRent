import { Link } from 'react-router-dom'
import Icon from './Icon'
import { formatDalasi, photoUrl } from '../utils/format'

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`

// "2 bedrooms · 1 bathroom · Furnished"
const facts = (listing) => {
  const bedrooms = listing.bedrooms === 0 ? 'Studio' : plural(listing.bedrooms, 'bedroom')
  const bathrooms = listing.bathrooms === 0 ? 'Shared bathroom' : plural(listing.bathrooms, 'bathroom')
  const furnished = listing.furnished ? 'Furnished' : 'Unfurnished'
  return [bedrooms, bathrooms, furnished].join(' · ')
}

// the whole card is one link to the listing
function ListingCard({ listing }) {
  const photos = listing.photos || []
  const count = photos.length

  return (
    <Link to={`/listings/${listing._id}`} className="group flex flex-col gap-3">
      <div className="relative aspect-4/3 overflow-hidden rounded-md bg-sand">
        {count > 0 ? (
          <img
            src={photoUrl(photos[0].url)}
            alt={`${listing.title}, photo 1 of ${count}`}
            loading="lazy"
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-line-strong">
            <Icon name="house" className="size-12" />
          </div>
        )}
        <div className="absolute bottom-3 left-3 flex gap-2">
          {count > 0 && (
            <span className="rounded-full bg-surface px-3 py-1 text-xs font-bold">{plural(count, 'photo')}</span>
          )}
          {listing.status === 'taken' && (
            <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-paper">Taken</span>
          )}
        </div>
      </div>

      <div className="flex items-baseline justify-between gap-3">
        <span className="eyebrow">{listing.area}</span>
        <span>
          <span className="text-md font-bold text-clay">{formatDalasi(listing.pricePerMonth)}</span>
          <span className="text-sm text-muted"> / month</span>
        </span>
      </div>
      <h3 className="line-clamp-2 text-md font-bold group-hover:underline">{listing.title}</h3>
      <p className="text-sm text-muted">{facts(listing)}</p>
    </Link>
  )
}

export default ListingCard
