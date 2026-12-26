import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getSentInquiries, deleteInquiry } from '../services/inquiryService'
import { formatDate } from '../utils/format'
import Button from '../components/Button'
import Alert from '../components/Alert'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'
import InquiryStatus from '../components/InquiryStatus'
import ConfirmDialog from '../components/ConfirmDialog'

// the renter's sent inquiries as cards
function MyInquiries() {
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    getSentInquiries()
      .then((data) => setInquiries(data.items))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const confirmDelete = async () => {
    setDeleting(true)
    try {
      await deleteInquiry(toDelete._id)
      setInquiries(inquiries.filter((item) => item._id !== toDelete._id))
      setSuccess('Inquiry deleted')
    } catch (err) {
      setError(err.message)
    }
    setDeleting(false)
    setToDelete(null)
  }

  return (
    <div className="page-container flex flex-col gap-8 py-12">
      <h1 className="heading-page">My inquiries</h1>

      <div className="flex flex-col gap-6 lg:max-w-form">
        {success && <Alert kind="success" title={success} onDismiss={() => setSuccess('')} />}
        {error && <Alert kind="error" title="Something went wrong" message={error} onDismiss={() => setError('')} />}

        {loading && (
          <div className="flex justify-center py-16">
            <Loading />
          </div>
        )}

        {!loading && inquiries.length === 0 && !error && (
          <EmptyState title="No inquiries yet" message="Find a place you like and ask the landlord about it.">
            <Button variant="secondary" to="/listings">Browse places</Button>
          </EmptyState>
        )}

        <ul className="flex flex-col gap-4">
          {inquiries.map((inquiry) => {
            const listing = inquiry.listing || {}
            return (
              <li key={inquiry._id} className="panel flex flex-col gap-3 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 flex-col gap-1">
                    <p className="eyebrow">{listing.area}</p>
                    <Link to={`/listings/${listing._id}`} className="font-bold hover:underline">{listing.title}</Link>
                  </div>
                  <InquiryStatus status={inquiry.status} />
                </div>
                <p className="line-clamp-3 whitespace-pre-line">{inquiry.message}</p>
                <p className="text-sm text-muted">
                  Sent {formatDate(inquiry.createdAt)}
                  {inquiry.landlord && ` · to ${inquiry.landlord.name}`}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  <Link to={`/inquiries/${inquiry._id}`} className="text-link">
                    {inquiry.status === 'new' ? 'View or edit' : 'View'}
                  </Link>
                  <button type="button" onClick={() => setToDelete(inquiry)} className="text-link-danger">Delete</button>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      {toDelete && (
        <ConfirmDialog
          title="Delete this inquiry?"
          message="The landlord won't see it any more. This can't be undone."
          confirmLabel="Delete inquiry"
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  )
}

export default MyInquiries
