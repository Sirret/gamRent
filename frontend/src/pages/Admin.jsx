import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllListings } from '../services/adminService'
import { deleteListing } from '../services/listingService'
import { formatDalasi, formatDate } from '../utils/format'
import Alert from '../components/Alert'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'
import Status from '../components/Status'
import Pager from '../components/Pager'
import ConfirmDialog from '../components/ConfirmDialog'

// every listing on the site, any status, for the admin
function Admin() {
  const [page, setPage] = useState(1)
  // bumped after a delete so the same page loads again
  const [reload, setReload] = useState(0)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  // result remembers which page load it belongs to, so changing page shows loading
  const key = `${page}-${reload}`
  const [result, setResult] = useState({ key: null, data: null, error: '' })
  const loading = result.key !== key
  const data = result.data

  useEffect(() => {
    let current = true
    getAllListings({ page })
      .then((res) => current && setResult({ key, data: res, error: '' }))
      .catch((err) => current && setResult({ key, data: null, error: err.message }))
    return () => {
      current = false
    }
  }, [key, page])

  const confirmDelete = async () => {
    setDeleting(true)
    try {
      await deleteListing(toDelete._id)
      setSuccess('Listing deleted')
      // the last one on a page: step back a page
      if (data.items.length === 1 && page > 1) setPage(page - 1)
      else setReload(reload + 1)
    } catch (err) {
      setError(err.message)
    }
    setDeleting(false)
    setToDelete(null)
  }

  const changePage = (next) => {
    setPage(next)
    window.scrollTo(0, 0)
  }

  return (
    <div className="page-container flex flex-col gap-8 py-12">
      <div className="flex flex-col gap-2">
        <h1 className="heading-page">All listings</h1>
        {data && <p className="lead">{data.total} listings, newest first</p>}
      </div>

      {success && <Alert kind="success" title={success} onDismiss={() => setSuccess('')} />}
      {error && <Alert kind="error" title="Something went wrong" message={error} onDismiss={() => setError('')} />}
      {result.error && <Alert kind="error" title="Could not load listings" message={result.error} />}

      {loading && (
        <div className="flex justify-center py-16">
          <Loading />
        </div>
      )}

      {!loading && data && data.items.length === 0 && (
        <EmptyState title="No listings yet" message="Listings show up here once landlords post them." />
      )}

      {!loading && data && data.items.length > 0 && (
        <>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Area</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Landlord</th>
                  <th>Listed</th>
                  <th><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((listing) => {
                  const owner = listing.owner || {}
                  return (
                    <tr key={listing._id}>
                      <td>
                        <Link to={`/listings/${listing._id}`} className="font-bold hover:underline">{listing.title}</Link>
                      </td>
                      <td>{listing.area}</td>
                      <td className="font-bold text-clay">{formatDalasi(listing.pricePerMonth)}</td>
                      <td><Status status={listing.status} /></td>
                      <td>
                        <p className="font-bold">{owner.name}</p>
                        {owner.email && <a href={`mailto:${owner.email}`} className="text-link">{owner.email}</a>}
                      </td>
                      <td className="whitespace-nowrap">{formatDate(listing.createdAt)}</td>
                      <td>
                        <button type="button" onClick={() => setToDelete(listing)} className="text-link-danger">Delete</button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <Pager page={data.page} pages={data.pages} onPageChange={changePage} />
        </>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete this listing and its inquiries?"
          message="This can't be undone."
          confirmLabel="Delete listing"
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  )
}

export default Admin
