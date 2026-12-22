import Button from '../components/Button'

function NotFound() {
  return (
    <div className="page-container flex flex-col items-start gap-6 py-16">
      <h1 className="heading-page">We can't find that page</h1>
      <Button to="/listings">Go to listings</Button>
    </div>
  )
}

export default NotFound
