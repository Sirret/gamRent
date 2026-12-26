import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyListings, updateListing, deleteListing } from '../services/listingService'
import { getReceivedInquiries, updateInquiry } from '../services/inquiryService'
import { formatDalasi, formatDate, photoUrl } from '../utils/format'
import inquiryStatuses from '../utils/inquiryStatuses'
import Button from '../components/Button'
import Alert from '../components/Alert'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'
import ListingCard from '../components/ListingCard'
import Status from '../components/Status'
import ConfirmDialog from '../components/ConfirmDialog'
import Field from '../components/Field'
import ExpandableText from '../components/ExpandableText'

// Edit, Mark taken/available and Delete, used by the table and the phone cards
function ListingActions({ listing, busy, onToggle, onDelete }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <Link to={`/listings/${listing._id}/edit`} className="text-link">Edit</Link>
      <button type="button" disabled={busy} onClick={() => onToggle(listing)} className="text-link disabled:text-faint">
        {listing.status === 'available' ? 'Mark taken' : 'Mark available'}
      </button>
      <button type="button" onClick={() => onDelete(listing)} className="text-link-danger">
        Delete
      </button>
    </div>
  )
}

// one inquiry from a renter, with its status select
function InquiryItem({ inquiry, busy, onStatus }) {
  const renter = inquiry.renter || {}
  const listing = inquiry.listing || {}

  return (
    <li className="panel flex flex-col gap-4 p-6 md:flex-row md:items-start md:justify-between md:gap-8">
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <p className="font-bold">{renter.name}</p>
          {renter.phone && <a href={`tel:${renter.phone}`} className="text-link">{renter.phone}</a>}
          <p className="text-sm text-muted">{formatDate(inquiry.createdAt)}</p>
        </div>
        <p className="text-sm text-muted">
          About <Link to={`/listings/${listing._id}`} className="font-bold text-ink hover:underline">{listing.title}</Link>
        </p>
        <ExpandableText text={inquiry.message} />
        <Link to={`/inquiries/${inquiry._id}`} className="text-link self-start text-sm">Open</Link>
      </div>
      <div className="shrink-0">
        <Field label="Status" as="select" value={inquiry.status} disabled={busy} onChange={(e) => onStatus(inquiry, e.target.value)}>
          {inquiryStatuses.map((item) => (
            <option key={item.value} value={item.value}>{item.label}</option>
          ))}
        </Field>
      </div>
    </li>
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
  const [inquiries, setInquiries] = useState([])
  const [inquiriesLoading, setInquiriesLoading] = useState(true)
  const [busyInquiryId, setBusyInquiryId] = useState(null)

  useEffect(() => {
    getMyListings()
      .then((data) => setListings(data.items))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
    getReceivedInquiries()
      .then((data) => setInquiries(data.items))
      .catch((err) => setError(err.message))
      .finally(() => setInquiriesLoading(false))
  }, [])

  // the patch answer has no names filled in, so only take the status from it
  const changeInquiryStatus = async (inquiry, status) => {
    setBusyInquiryId(inquiry._id)
    setError('')
    try {
      const saved = await updateInquiry(inquiry._id, { status })
      setInquiries(inquiries.map((item) => (item._id === saved._id ? { ...item, status: saved.status } : item)))
    } catch (err) {
      setError(err.message)
    }
    setBusyInquiryId(null)
  }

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
      // the listing's inquiries are deleted with it
      setInquiries(inquiries.filter((item) => item.listing && item.listing._id !== toDelete._id))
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

      <section className="flex flex-col gap-6 pt-8">
        <h2 className="heading-section">Inquiries on your places</h2>

        {inquiriesLoading && (
          <div className="flex justify-center py-16">
            <Loading />
          </div>
        )}

        {!inquiriesLoading && inquiries.length === 0 && (
          <EmptyState title="No inquiries yet" message="When renters ask about your places, they show up here." />
        )}

        {inquiries.length > 0 && (
          <ul className="flex flex-col gap-4">
            {inquiries.map((inquiry) => (
              <InquiryItem
                key={inquiry._id}
                inquiry={inquiry}
                busy={busyInquiryId === inquiry._id}
                onStatus={changeInquiryStatus}
              />
            ))}
          </ul>
        )}
      </section>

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
