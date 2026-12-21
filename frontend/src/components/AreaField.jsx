import Field from './Field'
import areas from '../utils/areas'

// area dropdown with "Any area" first; value '' means any
function AreaField({ value, onChange, label = 'Area' }) {
  return (
    <Field label={label} as="select" value={value} onChange={onChange}>
      <option value="">Any area</option>
      {areas.map((area) => (
        <option key={area} value={area}>{area}</option>
      ))}
    </Field>
  )
}

export default AreaField
