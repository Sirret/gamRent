import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getInquiryById, updateInquiry, deleteInquiry } from '../services/inquiryService'
import { formatDalasi, formatDate } from '../utils/format'
import inquiryStatuses from '../utils/inquiryStatuses'
import Avatar from '../components/Avatar'
import Button from '../components/Button'
import Field from '../components/Field'
import Alert from '../components/Alert'
import Loading from '../components/Loading'
import Icon from '../components/Icon'
import InquiryStatus from '../components/InquiryStatus'
import ConfirmDialog from '../components/ConfirmDialog'

// one inquiry: the renter can edit it while it is new and delete it, the landlord sets the status
function InquiryDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  // result remembers which id it belongs to, so moving to another inquiry shows loading
  const [result, setResult] = useState({ id: null, inquiry: null, error: '' })
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [confirming, setConfirming] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const loading = result.id !== id
  const inquiry = result.inquiry

  useEffect(() => {
    let current = true
    getInquiryById(id)
      .then((data) => current && setResult({ id, inquiry: data, error: '' }))
      .catch((err) => current && setResult({ id, inquiry: null, error: err.message }))
    return () => {
      current = false
    }
  }, [id])

  const isRenter = user.role === 'renter'
  const back = isRenter ? { to: '/my-inquiries', label: 'My inquiries' } : { to: '/dashboard', label: 'Dashboard' }

  const backLink = (
    <Link to={back.to} className="text-link inline-flex items-center gap-1 self-start">
      <Icon name="chevron-left" className="size-5" />
      {back.label}
    </Link>
  )

  if (loading) {
    return (
      <div className="page-container flex flex-col gap-8 py-8">
        {backLink}
        <div className="flex justify-center py-16">
          <Loading />
        </div>
      </div>
    )
  }

  if (result.error) {
    return (
      <div className="page-container flex flex-col gap-8 py-8">
        {backLink}
        <Alert kind="error" title="Could not load this inquiry" message={result.error} />
      </div>
    )
  }

  // the patch answer has no names filled in, so only take the changed fields from it
  const save = async (changes) => {
    setSaving(true)
    setError('')
    try {
      const saved = await updateInquiry(id, changes)
      setResult({ ...result, inquiry: { ...inquiry, message: saved.message, status: saved.status } })
      setEditing(false)
      setSuccess(changes.status ? 'Status saved' : 'Message saved')
    } catch (err) {
      setError(err.message)
    }
    setSaving(false)
  }

  const confirmDelete = async () => {
    setDeleting(true)
    try {
      await deleteInquiry(id)
      navigate('/my-inquiries')
    } catch (err) {
      setError(err.message)
      setDeleting(false)
      setConfirming(false)
    }
  }

  const listing = inquiry.listing || {}
  // the renter sees the landlord, the landlord sees the renter
  const person = (isRenter ? inquiry.landlord : inquiry.renter) || {}
  const isNew = inquiry.status === 'new'

  return (
    <div className="page-container flex flex-col gap-8 py-8">
      {backLink}

      <div className="flex flex-col gap-8 lg:max-w-form">
        <div className="flex flex-col gap-3">
          <p className="eyebrow">{[listing.area, listing.pricePerMonth && formatDalasi(listing.pricePerMonth)].filter(Boolean).join(' · ')}</p>
          <h1 className="heading-page">{listing.title}</h1>
          <Link to={`/listings/${listing._id}`} className="text-link self-start">View place</Link>
        </div>

        {success && <Alert kind="success" title={success} onDismiss={() => setSuccess('')} />}
        {error && <Alert kind="error" title="Something went wrong" message={error} onDismiss={() => setError('')} />}

        <div className="panel flex flex-col gap-6 p-6">
          <div className="flex flex-wrap items-center gap-4">
            <Avatar name={person.name || '?'} size="lg" />
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="font-bold">{person.name}</p>
              <p className="text-sm text-muted">{isRenter ? 'Landlord' : 'Renter'}</p>
              {person.email && <a href={`mailto:${person.email}`} className="text-link text-sm">{person.email}</a>}
            </div>
            {person.phone && (
              <Button variant="secondary" href={`tel:${person.phone}`} className="w-full md:w-auto">Call {person.phone}</Button>
            )}
          </div>

          <div className="flex flex-col gap-3 border-t border-line pt-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="heading-panel">{isRenter ? 'Your message' : 'Message'}</h2>
              {isRenter && <InquiryStatus status={inquiry.status} />}
            </div>

            {editing ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  save({ message: draft })
                }}
                className="flex flex-col gap-4"
              >
                <Field
                  label="Your message"
                  as="textarea"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={1000}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                />
                <div className="flex flex-wrap gap-3">
                  <Button type="submit" loading={saving}>Save message</Button>
                  <Button variant="quiet" onClick={() => setEditing(false)}>Cancel</Button>
                </div>
              </form>
            ) : (
              <p className="whitespace-pre-line">{inquiry.message}</p>
            )}
            <p className="text-sm text-muted">Sent {formatDate(inquiry.createdAt)}</p>
          </div>

          {!isRenter && (
            <div className="border-t border-line pt-6">
              <Field label="Status" as="select" value={inquiry.status} disabled={saving} onChange={(e) => save({ status: e.target.value })}>
                {inquiryStatuses.map((item) => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </Field>
            </div>
          )}

          {isRenter && !editing && (
            <div className="flex flex-col gap-3 border-t border-line pt-6">
              {!isNew && <p className="text-sm text-muted">The landlord has seen this, so it can't be edited any more.</p>}
              <div className="flex flex-wrap gap-3">
                {isNew && (
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setDraft(inquiry.message)
                      setEditing(true)
                    }}
                  >
                    Edit message
                  </Button>
                )}
                <Button variant="danger" onClick={() => setConfirming(true)}>Delete inquiry</Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {confirming && (
        <ConfirmDialog
          title="Delete this inquiry?"
          message="The landlord won't see it any more. This can't be undone."
          confirmLabel="Delete inquiry"
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  )
}

export default InquiryDetail
