// grey stand-in with the same shape as a ListingCard while listings load
function ListingSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-3 motion-safe:animate-pulse">
      <div className="aspect-4/3 rounded-md bg-sand" />
      <div className="h-4 w-1/3 rounded-sm bg-sand" />
      <div className="h-6 w-3/4 rounded-sm bg-sand" />
      <div className="h-4 w-1/2 rounded-sm bg-sand" />
    </div>
  )
}

export default ListingSkeleton
