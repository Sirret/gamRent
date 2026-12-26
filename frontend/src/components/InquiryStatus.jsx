import inquiryStatuses from '../utils/inquiryStatuses'

// inquiry status as plain text, no colours: New is bold ink, Replied is muted, Closed is muted and struck through
const looks = {
  new: 'font-bold text-ink',
  replied: 'text-muted',
  closed: 'text-muted line-through',
}

function InquiryStatus({ status }) {
  const found = inquiryStatuses.find((item) => item.value === status) || inquiryStatuses[0]
  return <span className={looks[found.value]}>{found.label}</span>
}

export default InquiryStatus
