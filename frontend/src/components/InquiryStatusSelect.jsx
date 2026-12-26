import inquiryStatuses from '../utils/inquiryStatuses'
import Field from './Field'

// the landlord's status dropdown; New shows while it is new but can't be chosen again
function InquiryStatusSelect({ status, disabled, onChange }) {
  return (
    <Field label="Status" as="select" value={status} disabled={disabled} onChange={(e) => onChange(e.target.value)}>
      {inquiryStatuses.map((item) => (
        <option key={item.value} value={item.value} disabled={item.value === 'new'}>{item.label}</option>
      ))}
    </Field>
  )
}

export default InquiryStatusSelect
