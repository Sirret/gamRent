// "Available" is an ink dot and bold ink text, "Taken" is muted; no coloured badges
function Status({ status }) {
  const available = status === 'available'

  return (
    <span className={`inline-flex items-center gap-2 ${available ? 'font-bold text-ink' : 'text-muted'}`}>
      <span aria-hidden="true" className={`size-2 rounded-full ${available ? 'bg-ink' : 'bg-muted'}`} />
      {available ? 'Available' : 'Taken'}
    </span>
  )
}

export default Status
