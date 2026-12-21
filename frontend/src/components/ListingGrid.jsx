import ListingCard from './ListingCard'
import ListingSkeleton from './ListingSkeleton'

// card grid: 1 column on phone, 2 from sm, 3 from lg
// while loading it shows skeletonCount grey cards instead
function ListingGrid({ listings = [], loading = false, skeletonCount = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
      {loading
        ? Array.from({ length: skeletonCount }, (_, i) => <ListingSkeleton key={i} />)
        : listings.map((listing) => <ListingCard key={listing._id} listing={listing} />)}
    </div>
  )
}

export default ListingGrid
