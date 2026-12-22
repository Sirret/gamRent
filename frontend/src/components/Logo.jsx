import { Link } from 'react-router-dom'
import { PIN_PATH, HOUSE_PATH } from '../utils/pin'

// clay map pin with a small house cut into it, then the name
function Logo() {
  return (
    <Link to="/" className="inline-flex items-center gap-2">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 lg:size-7">
        <path className="fill-clay" d={PIN_PATH} />
        <path className="fill-surface" d={HOUSE_PATH} />
      </svg>
      <span className="font-display text-lg font-extrabold tracking-tight lg:text-xl">
        GamRent
      </span>
    </Link>
  )
}

export default Logo
