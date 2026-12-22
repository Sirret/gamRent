import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createListing, getListingById, updateListing } from '../services/listingService'
import Field from '../components/Field'
import AreaField from '../components/AreaField'
import Button from '../components/Button'
import Alert from '../components/Alert'
import Loading from '../components/Loading'
import MiniMap from '../components/MiniMap'
import PhotoPicker from '../components/PhotoPicker'

const emptyForm = {
  title: '',
  description: '',
  area: '',
  address: '',
  pricePerMonth: '',
  bedrooms: '',
  bathrooms: '',
  furnished: 'false',
  status: 'available',
}

// /listings/new and /listings/:id/edit
function ListingForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState(emptyForm)
  const [location, setLocation] = useState(null)
  const [existingPhotos, setExistingPhotos] = useState([])
  const [removeIds, setRemoveIds] = useState([])
  const [newFiles, setNewFiles] = useState([])

  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [locationError, setLocationError] = useState('')

  useEffect(() => {
    if (!isEdit) return
    getListingById(id)
      .then((listing) => {
        setForm({
          title: listing.title,
          description: listing.description,
          area: listing.area,
          address: listing.address || '',
          pricePerMonth: String(listing.pricePerMonth),
          bedrooms: String(listing.bedrooms),
          bathrooms: String(listing.bathrooms),
          furnished: String(listing.furnished),
          status: listing.status,
        })
        setLocation(listing.location)
        setExistingPhotos(listing.photos || [])
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id, isEdit])

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const pickLocation = (point) => {
    setLocation(point)
    setLocationError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!location) {
      setLocationError('Click the map to set where the place is.')
      return
    }

    const data = new FormData()
    Object.keys(form).forEach((key) => {
      if (key === 'status' && !isEdit) return
      data.append(key, form[key])
    })
    data.append('location[lat]', location.lat)
    data.append('location[lng]', location.lng)
    newFiles.forEach((file) => data.append('photos', file))
    removeIds.forEach((publicId) => data.append('removePhotos[]', publicId))

    setError('')
    setSaving(true)
    try {
      const saved = isEdit ? await updateListing(id, data) : await createListing(data)
      navigate(`/listings/${saved._id}`)
    } catch (err) {
      setError(err.message)
      setSaving(false)
      window.scrollTo(0, 0)
    }
  }

  if (loading) {
    return (
      <div className="page-container flex justify-center py-16">
        <Loading />
      </div>
    )
  }

  return (
    <div className="page-container py-12">
      <div className="mx-auto flex max-w-form flex-col gap-8">
        <h1 className="heading-page">{isEdit ? 'Edit listing' : 'List a place'}</h1>
        {error && <Alert kind="error" title="Could not save the listing" message={error} onDismiss={() => setError('')} />}

        <form onSubmit={handleSubmit} className="flex flex-col gap-10">
          <fieldset className="flex flex-col gap-4">
            <legend className="heading-panel mb-4">The place</legend>
            <Field label="Title" required maxLength={100} value={form.title} onChange={update('title')} />
            <Field
              label="Description"
              as="textarea"
              rows={6}
              required
              maxLength={2000}
              value={form.description}
              onChange={update('description')}
            />
            <AreaField emptyLabel="Choose an area" required value={form.area} onChange={update('area')} />
            <Field
              label="Address (optional)"
              hint="A street or landmark, for example Old Cape Road"
              maxLength={200}
              value={form.address}
              onChange={update('address')}
            />
          </fieldset>

          <fieldset className="flex flex-col gap-4">
            <legend className="heading-panel mb-4">Price and rooms</legend>
            <Field
              label="Price per month (D)"
              type="number"
              inputMode="numeric"
              required
              min="500"
              max="500000"
              value={form.pricePerMonth}
              onChange={update('pricePerMonth')}
            />
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Bedrooms" type="number" required min="0" max="10" hint="0 for a studio" value={form.bedrooms} onChange={update('bedrooms')} />
              <Field label="Bathrooms" type="number" required min="0" max="10" hint="0 if shared" value={form.bathrooms} onChange={update('bathrooms')} />
              <Field label="Furnished" as="select" value={form.furnished} onChange={update('furnished')}>
                <option value="false">No</option>
                <option value="true">Yes</option>
              </Field>
            </div>
            {isEdit && (
              <Field label="Status" as="select" value={form.status} onChange={update('status')}>
                <option value="available">Available</option>
                <option value="taken">Taken</option>
              </Field>
            )}
          </fieldset>

          <fieldset className="flex flex-col gap-4">
            <legend className="heading-panel mb-4">Photos</legend>
            <PhotoPicker
              existing={existingPhotos}
              files={newFiles}
              onAddFiles={(files) => setNewFiles([...newFiles, ...files])}
              onRemoveFile={(index) => setNewFiles(newFiles.filter((_, i) => i !== index))}
              onRemoveExisting={(publicId) => {
                setExistingPhotos(existingPhotos.filter((photo) => photo.publicId !== publicId))
                setRemoveIds([...removeIds, publicId])
              }}
            />
          </fieldset>

          <fieldset className="flex flex-col gap-4">
            <legend className="heading-panel mb-4">Location</legend>
            <MiniMap location={location} onPick={pickLocation} />
            {locationError && <p className="text-sm text-danger">{locationError}</p>}
          </fieldset>

          <div className="flex flex-wrap items-center gap-6">
            <Button type="submit" size="lg" loading={saving}>{isEdit ? 'Save changes' : 'Post listing'}</Button>
            <Button variant="quiet" to="/dashboard">Cancel</Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ListingForm
