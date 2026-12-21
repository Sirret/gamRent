import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Field from './Field'
import AreaField from './AreaField'
import Button from './Button'
import Icon from './Icon'
import { formatDalasi } from '../utils/format'

const filterKeys = ['q', 'area', 'minPrice', 'maxPrice', 'bedrooms']

const bedroomOptions = [
  { value: '', label: 'Any' },
  { value: '0', label: 'Studio' },
  { value: '1', label: '1+' },
  { value: '2', label: '2+' },
  { value: '3', label: '3+' },
]

// text for each active filter chip
const chipLabel = {
  q: (value) => `"${value}"`,
  area: (value) => value,
  minPrice: (value) => `From ${formatDalasi(value)}`,
  maxPrice: (value) => `Up to ${formatDalasi(value)}`,
  bedrooms: (value) => (value === '0' ? 'Studio' : `${value}+ bedrooms`),
}

// all filters live in the url, e.g. /listings?area=Bakau&maxPrice=15000
// give it key={searchParams.toString()} so it refills when the url changes
function FilterBar() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [form, setForm] = useState(() =>
    Object.fromEntries(filterKeys.map((key) => [key, searchParams.get(key) || '']))
  )
  const [open, setOpen] = useState(false)

  const activeKeys = filterKeys.filter((key) => searchParams.get(key))

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    filterKeys.forEach((key) => {
      const value = form[key].trim()
      if (value) next[key] = value
    })
    setSearchParams(next)
  }

  const clearFilters = () => setSearchParams({})

  return (
    <div className="flex flex-col gap-4">
      {/* phone: show or hide the form */}
      <div className="grid grid-cols-2 gap-3 md:hidden">
        <Button variant="dark" aria-expanded={open} aria-controls="filters" onClick={() => setOpen(!open)}>
          Filters{activeKeys.length > 0 && ` (${activeKeys.length})`}
        </Button>
        <Button variant="quiet" to="/map" icon={<Icon name="map" />}>Map</Button>
      </div>

      <form
        id="filters"
        onSubmit={handleSubmit}
        className={`${open ? 'flex' : 'hidden'} flex-col gap-6 rounded-lg border border-line-strong bg-surface p-6 md:flex`}
      >
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
          <div className="md:col-span-3 lg:col-span-2">
            <Field label="Search" type="search" value={form.q} onChange={update('q')} />
          </div>
          <AreaField value={form.area} onChange={update('area')} />
          <Field label="Min price (D)" type="number" min="0" inputMode="numeric" value={form.minPrice} onChange={update('minPrice')} />
          <Field label="Max price (D)" type="number" min="0" inputMode="numeric" value={form.maxPrice} onChange={update('maxPrice')} />
        </div>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <fieldset>
            <legend className="mb-2 text-sm font-bold">Bedrooms</legend>
            <div className="flex flex-wrap gap-2">
              {bedroomOptions.map((option) => {
                const on = form.bedrooms === option.value
                return (
                  <button
                    key={option.label}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setForm({ ...form, bedrooms: option.value })}
                    className={`min-h-touch rounded-full border-thick px-4 font-bold transition-press ${on ? 'border-ink bg-ink text-paper' : 'border-line-strong bg-field hover:border-ink'}`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div className="flex items-center gap-6">
            <Button type="submit" className="flex-1 md:flex-none">Apply filters</Button>
            <button type="button" onClick={clearFilters} className="text-link">Clear</button>
          </div>
        </div>
      </form>

      {activeKeys.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          {activeKeys.map((key) => (
            <span key={key} className="chip">{chipLabel[key](searchParams.get(key))}</span>
          ))}
          <button type="button" onClick={clearFilters} className="text-link">Clear</button>
        </div>
      )}
    </div>
  )
}

export default FilterBar
