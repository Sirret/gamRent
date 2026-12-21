import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getListings } from '../services/listingService'
import FilterBar from '../components/FilterBar'
import ListingGrid from '../components/ListingGrid'
import Pager from '../components/Pager'
import Alert from '../components/Alert'
import EmptyState from '../components/EmptyState'
import Button from '../components/Button'
import Icon from '../components/Icon'

function Listings() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.toString()

  // result remembers which query it belongs to, so a new query shows loading
  const [result, setResult] = useState({ query: null, items: [], page: 1, pages: 1, total: 0, error: '' })
  const loading = result.query !== query

  useEffect(() => {
    let current = true
    getListings(Object.fromEntries(new URLSearchParams(query)))
      .then((data) => current && setResult({ query, ...data, error: '' }))
      .catch((err) => current && setResult({ query, items: [], page: 1, pages: 1, total: 0, error: err.message }))
    return () => {
      current = false
    }
  }, [query])

  const goToPage = (page) => {
    const next = new URLSearchParams(searchParams)
    next.set('page', page)
    setSearchParams(next)
    window.scrollTo(0, 0)
  }

  const countLine = `${result.total} ${result.total === 1 ? 'place matches' : 'places match'} · newest first`

  return (
    <div className="page-container flex flex-col gap-8 py-12">
      <div className="flex items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="heading-page">Places to rent</h1>
          {!loading && !result.error && <p className="lead">{countLine}</p>}
        </div>
        <div className="hidden lg:block">
          <Button variant="quiet" to="/map" icon={<Icon name="map" />}>Show on the map</Button>
        </div>
      </div>

      <FilterBar key={query} />

      {result.error && !loading && <Alert kind="error" title="Could not load places" message={result.error} />}

      {!loading && !result.error && result.items.length === 0 ? (
        <EmptyState title="No listings match these filters" message="Try a wider price range or another area.">
          <Button variant="secondary" onClick={() => setSearchParams({})}>Clear filters</Button>
        </EmptyState>
      ) : (
        !result.error && <ListingGrid listings={result.items} loading={loading} skeletonCount={6} />
      )}

      {!loading && <Pager page={result.page} pages={result.pages} onPageChange={goToPage} />}
    </div>
  )
}

export default Listings
