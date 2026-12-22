import Field from './Field'
import areas from '../utils/areas'

// area dropdown; the first option (value '') is "Any area" in filters
// and "Choose an area" in the listing form
function AreaField({ value, onChange, label = 'Area', emptyLabel = 'Any area', ...rest }) {
  return (
    <Field label={label} as="select" value={value} onChange={onChange} {...rest}>
      <option value="">{emptyLabel}</option>
      {areas.map((area) => (
        <option key={area} value={area}>{area}</option>
      ))}
    </Field>
  )
}

export default AreaField
