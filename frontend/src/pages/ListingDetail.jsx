import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getListingById } from '../services/listingService'
import { formatDalasi, bedroomsLabel, bathroomsLabel } from '../utils/format'
import Gallery from '../components/Gallery'
import MiniMap from '../components/MiniMap'
import Status from '../components/Status'
import Avatar from '../components/Avatar'
import Button from '../components/Button'
import Alert from '../components/Alert'
import Icon from '../components/Icon'
import AskForm from '../components/AskForm'

function ListingDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // result remembers which id it belongs to, so moving to another listing shows loading
  const [result, setResult] = useState({ id: null, listing: null, error: '' })
  const loading = result.id !== id
  const listing = result.listing

  useEffect(() => {
    let current = true
    getListingById(id)
      .then((data) => current && setResult({ id, listing: data, error: '' }))
      .catch((err) => current && setResult({ id, listing: null, error: err.message }))
    return () => {
      current = false
    }
  }, [id])

  // back to the results the person came from, so their filters stay
  const goBack = () => (location.key !== 'default' ? navigate(-1) : navigate('/listings'))

  const backLink = (
    <button type="button" onClick={goBack} className="text-link inline-flex items-center gap-1 self-start">
      <Icon name="chevron-left" className="size-5" />
      Back to results
    </button>
  )

  if (loading) {
    return (
      <div className="page-container flex flex-col gap-8 py-8">
        {backLink}
        <div aria-hidden="true" className="motion-safe:animate-pulse">
          <div className="h-gallery-phone rounded-md bg-sand lg:hidden" />
          <div className="hidden grid-rows-gallery lg:grid">
            <div className="row-span-2 rounded-md bg-sand" />
          </div>
        </div>
      </div>
    )
  }

  if (result.error) {
    return (
      <div className="page-container flex flex-col gap-8 py-8">
        {backLink}
        <Alert kind="error" title="Could not load this place" message={result.error} />
      </div>
    )
  }

  const owner = listing.owner || {}
  const isOwner = user && owner._id === user._id
  const isTaken = listing.status === 'taken'
  const canAsk = !isTaken && user && user.role === 'renter'

  const facts = [
    { label: 'Bedrooms', value: bedroomsLabel(listing.bedrooms) },
    { label: 'Bathrooms', value: bathroomsLabel(listing.bathrooms) },
    { label: 'Furnished', value: listing.furnished ? 'Yes' : 'No' },
    { label: 'Listed', value: new Date(listing.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) },
  ]

  return (
    <div className="page-container flex flex-col gap-8 py-8">
      {backLink}
      <Gallery photos={listing.photos || []} title={listing.title} />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-detail">
        <div className="flex min-w-0 flex-col gap-10">
          <div className="flex flex-col gap-3">
            <p className="eyebrow">{[listing.area, listing.address].filter(Boolean).join(' · ')}</p>
            <h1 className="heading-page">{listing.title}</h1>
          </div>

          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line-strong bg-line-strong lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1 bg-surface p-4">
                <dt className="eyebrow">{fact.label}</dt>
                <dd className="font-bold">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <section className="flex flex-col gap-4">
            <h2 className="heading-section">About this place</h2>
            <p className="whitespace-pre-line lg:max-w-reading lg:text-md">{listing.description}</p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="heading-section">Where it is</h2>
            <MiniMap location={listing.location} />
          </section>
        </div>

        <aside className="flex flex-col gap-6 self-start rounded-lg border border-line-strong bg-surface p-6 lg:sticky lg:top-6">
          <div className="flex flex-col gap-2">
            <p>
              <span className="heading-page text-clay">{formatDalasi(listing.pricePerMonth)}</span>
              <span className="text-muted"> / month</span>
            </p>
            <Status status={listing.status} />
          </div>

          <div className="flex items-center gap-3 border-y border-line py-4">
            <Avatar name={owner.name || '?'} size="lg" />
            <div>
              <p className="font-bold">{owner.name}</p>
              <p className="text-sm text-muted">Landlord</p>
            </div>
          </div>

          {/* phone: Send inquiry sits beside Call and jumps down to the form */}
          {(owner.phone || canAsk) && (
            <div className="flex gap-3">
              {owner.phone && (
                <Button variant="secondary" href={`tel:${owner.phone}`} className="flex-1">
                  {canAsk ? (
                    <>
                      <span className="lg:hidden">Call</span>
                      <span className="hidden lg:inline">Call {owner.phone}</span>
                    </>
                  ) : (
                    `Call ${owner.phone}`
                  )}
                </Button>
              )}
              {canAsk && <Button href="#ask" className="flex-1 lg:hidden">Send inquiry</Button>}
            </div>
          )}

          {isTaken && <Alert kind="info" title="This place is taken" />}

          {!isTaken && !user && (
            <Alert kind="info" title="Log in as a renter to ask about this place">
              <Button to="/login" state={{ from: location.pathname }}>Log in</Button>
              <Button variant="quiet" to="/register" state={{ from: location.pathname }}>Register</Button>
            </Alert>
          )}

          {canAsk && <AskForm listingId={listing._id} landlordName={owner.name} />}

          {isOwner && (
            <Button variant="secondary" to={`/listings/${listing._id}/edit`}>Edit listing</Button>
          )}
        </aside>
      </div>
    </div>
  )
}

export default ListingDetail
