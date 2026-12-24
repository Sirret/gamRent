import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getListings } from '../services/listingService'
import areas from '../utils/areas'
import Field from '../components/Field'
import AreaField from '../components/AreaField'
import Button from '../components/Button'
import Icon from '../components/Icon'
import Alert from '../components/Alert'
import EmptyState from '../components/EmptyState'
import ListingGrid from '../components/ListingGrid'

function Home() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [q, setQ] = useState('')
  const [area, setArea] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getListings({ limit: 6 })
      .then((data) => setListings(data.items))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    const filters = {}
    if (q.trim()) filters.q = q.trim()
    if (area) filters.area = area
    if (maxPrice) filters.maxPrice = maxPrice
    navigate(`/listings?${new URLSearchParams(filters)}`)
  }

  const showLandlordBand = !user || user.role === 'renter'

  return (
    <>
      <section className="page-container grid grid-cols-1 gap-12 py-12 lg:grid-cols-hero lg:py-16">
        <div className="flex flex-col gap-6">
          <h1 className="heading-hero lg:max-w-hero-title">Find a room or flat to rent in The Gambia</h1>
          <p className="lead">
            Every place has photos, a monthly price in dalasi and a pin on the map. Found one you like? Send the landlord an inquiry or call them.
          </p>

          <form
            onSubmit={handleSearch}
            className="flex flex-col gap-4 rounded-lg border border-line-strong bg-surface p-4 lg:flex-row lg:items-end"
          >
            <div className="lg:flex-1">
              <Field label="Search" type="search" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-4 lg:flex-1">
              <AreaField value={area} onChange={(e) => setArea(e.target.value)} />
              <Field
                label="Max price (D)"
                type="number"
                min="0"
                inputMode="numeric"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
            <Button type="submit" size="lg" icon={<Icon name="search" />} className="w-full lg:w-auto">
              Search
            </Button>
          </form>

          {/* phone: areas as a scrolling row of chips */}
          <div className="flex gap-3 overflow-x-auto lg:hidden">
            {areas.map((name) => (
              <Link key={name} to={`/listings?area=${name}`} className="chip min-h-touch shrink-0">
                {name}
              </Link>
            ))}
          </div>
        </div>

        {/* laptop: areas panel */}
        <aside className="hidden flex-col gap-4 self-start rounded-lg bg-sand p-6 lg:flex">
          <h2 className="heading-panel">Browse by area</h2>
          <ul className="grid grid-cols-2 gap-x-6">
            {areas.map((name) => (
              <li key={name} className="border-t border-line-strong">
                <Link to={`/listings?area=${name}`} className="block py-3 font-bold transition-press hover:text-clay">
                  {name}
                </Link>
              </li>
            ))}
            <li className="border-t border-line-strong">
              <Link to="/map" className="text-link block py-3">See the map</Link>
            </li>
          </ul>
        </aside>
      </section>

      <section className="page-container flex flex-col gap-8 pb-16">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="heading-section">Newest places</h2>
          <Link to="/listings" className="text-link">See all places</Link>
        </div>
        {error && <Alert kind="error" title="Could not load places" message={error} />}
        {!error && !loading && listings.length === 0 && <EmptyState title="No places listed yet" />}
        {!error && <ListingGrid listings={listings} loading={loading} />}
      </section>

      {showLandlordBand && (
        <section className="bg-ink py-16 text-paper">
          <div className="page-container flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-2">
              <h2 className="heading-section">Have a room or flat to let?</h2>
              <p className="text-line">
                Post it free with up to 6 photos and a pin on the map. Renters send you an inquiry, and you call them back.
              </p>
            </div>
            <Button variant="onDark" to="/register?role=landlord" className="self-start lg:self-auto">
              Register as a landlord
            </Button>
          </div>
        </section>
      )}
    </>
  )
}

export default Home
