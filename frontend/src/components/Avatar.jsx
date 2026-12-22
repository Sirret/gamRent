import { initials } from '../utils/format'

const sizes = {
  sm: 'size-8 text-sm',
  lg: 'size-12',
}

// sand circle with the person's initials
function Avatar({ name, size = 'sm' }) {
  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 items-center justify-center rounded-full bg-sand font-bold ${sizes[size]}`}>
      {initials(name)}
    </span>
  )
}

export default Avatar
