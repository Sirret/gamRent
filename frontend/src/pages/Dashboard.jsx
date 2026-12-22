import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyListings, updateListing, deleteListing } from '../services/listingService'
import { formatDalasi, photoUrl } from '../utils/format'
import Button from '../components/Button'
import Alert from '../components/Alert'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'
import ListingCard from '../components/ListingCard'
import Status from '../components/Status'
import ConfirmDialog from '../components/ConfirmDialog'

// Edit, Mark taken/available and Delete, used by the table and the phone cards
function ListingActions({ listing, busy, onToggle, onDelete }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <Link to={`/listings/${listing._id}/edit`} className="text-link">Edit</Link>
      <button type="button" disabled={busy} onClick={() => onToggle(listing)} className="text-link disabled:text-faint">
        {listing.status === 'available' ? 'Mark taken' : 'Mark available'}
      </button>
      <button type="button" onClick={() => onDelete(listing)} className="font-bold text-danger hover:underline">
        Delete
      </button>
    </div>
  )
}

function Dashboard() {
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [busyId, setBusyId] = useState(null)
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    getMyListings()
      .then((data) => setListings(data.items))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const toggleStatus = async (listing) => {
    const status = listing.status === 'available' ? 'taken' : 'available'
    setBusyId(listing._id)
    setError('')
    try {
      const saved = await updateListing(listing._id, { status })
      setListings(listings.map((item) => (item._id === saved._id ? saved : item)))
    } catch (err) {
      setError(err.message)
    }
    setBusyId(null)
  }

  const confirmDelete = async () => {
    setDeleting(true)
    try {
      await deleteListing(toDelete._id)
      setListings(listings.filter((item) => item._id !== toDelete._id))
      setSuccess('Listing deleted')
    } catch (err) {
      setError(err.message)
    }
    setDeleting(false)
    setToDelete(null)
  }

  const actionProps = { onToggle: toggleStatus, onDelete: setToDelete }

  return (
    <div className="page-container flex flex-col gap-8 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="heading-page">Your places</h1>
        <Button to="/listings/new">List a place</Button>
      </div>

      {success && <Alert kind="success" title={success} onDismiss={() => setSuccess('')} />}
      {error && <Alert kind="error" title="Something went wrong" message={error} onDismiss={() => setError('')} />}

      {loading && (
        <div className="flex justify-center py-16">
          <Loading />
        </div>
      )}

      {!loading && listings.length === 0 && !error && (
        <EmptyState title="No places yet" message="List your first place so renters can find it.">
          <Button variant="secondary" to="/listings/new">List a place</Button>
        </EmptyState>
      )}

      {listings.length > 0 && (
        <>
          {/* tablet and laptop: table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="data-table">
              <thead>
                <tr>
                  <th><span className="sr-only">Photo</span></th>
                  <th>Title</th>
                  <th>Area</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {listings.map((listing) => {
                  const photo = listing.photos && listing.photos[0]
                  return (
                    <tr key={listing._id}>
                      <td>
                        {photo ? (
                          <img src={photoUrl(photo.url)} alt="" className="h-thumb-h w-thumb-w rounded-sm object-cover" />
                        ) : (
                          <span className="block h-thumb-h w-thumb-w rounded-sm bg-sand" />
                        )}
                      </td>
                      <td>
                        <Link to={`/listings/${listing._id}`} className="font-bold hover:underline">{listing.title}</Link>
                      </td>
                      <td>{listing.area}</td>
                      <td className="font-bold text-clay">{formatDalasi(listing.pricePerMonth)}</td>
                      <td><Status status={listing.status} /></td>
                      <td>
                        <ListingActions listing={listing} busy={busyId === listing._id} {...actionProps} />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* phone: cards */}
          <ul className="flex flex-col gap-10 md:hidden">
            {listings.map((listing) => (
              <li key={listing._id} className="flex flex-col gap-3">
                <ListingCard listing={listing} />
                <ListingActions listing={listing} busy={busyId === listing._id} {...actionProps} />
              </li>
            ))}
          </ul>
        </>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete this listing?"
          message="Its photos and inquiries are deleted too. This can't be undone."
          confirmLabel="Delete listing"
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  )
}

export default Dashboard
