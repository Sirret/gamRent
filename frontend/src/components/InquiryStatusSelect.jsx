import inquiryStatuses from '../utils/inquiryStatuses'
import Field from './Field'

// a landlord can only answer an inquiry, so the choices are Replied and Closed
const answers = inquiryStatuses.filter((item) => item.value !== 'new')

// the landlord's status dropdown; a new inquiry shows a placeholder that can't be picked
function InquiryStatusSelect({ status, disabled, onChange }) {
  return (
    <Field label="Status" as="select" value={status === 'new' ? '' : status} disabled={disabled} onChange={(e) => onChange(e.target.value)}>
      {status === 'new' && <option value="" disabled hidden>Not answered yet</option>}
      {answers.map((item) => (
        <option key={item.value} value={item.value}>{item.label}</option>
      ))}
    </Field>
  )
}

export default InquiryStatusSelect
