import { useState } from 'react'
import { Link } from 'react-router-dom'
import { createInquiry } from '../services/inquiryService'
import Field from './Field'
import Button from './Button'
import Alert from './Alert'

// "Ask about this place" on the listing page, for renters
function AskForm({ listingId, landlordName }) {
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const firstName = (landlordName || 'The landlord').split(' ')[0]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      await createInquiry({ listing: listingId, message })
      setSent(true)
    } catch (err) {
      setError(err.message)
    }
    setSending(false)
  }

  if (sent) {
    return (
      <Alert kind="success" title="Inquiry sent" message={`${firstName} will see your name and phone number.`}>
        <Link to="/my-inquiries" className="text-link">Follow it on My inquiries</Link>
      </Alert>
    )
  }

  return (
    <form id="ask" onSubmit={handleSubmit} className="flex scroll-mt-6 flex-col gap-4">
      <h2 className="heading-panel">Ask about this place</h2>
      {error && <Alert kind="error" title="Could not send" message={error} onDismiss={() => setError('')} />}
      <Field
        label="Your message"
        as="textarea"
        rows={5}
        required
        minLength={10}
        maxLength={1000}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <Button type="submit" size="lg" loading={sending}>Send inquiry</Button>
      <p className="text-sm text-muted">{firstName} sees your name and phone number and usually calls you back.</p>
    </form>
  )
}

export default AskForm
