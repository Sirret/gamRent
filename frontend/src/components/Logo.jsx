import { Link } from 'react-router-dom'

// clay map pin with a small house cut into it, then the name
function Logo() {
  return (
    <Link to="/" className="inline-flex items-center gap-2">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 lg:size-7">
        <path
          className="fill-clay"
          d="M12 2C7.6 2 4 5.4 4 9.7 4 15.2 12 22 12 22s8-6.8 8-12.3C20 5.4 16.4 2 12 2z"
        />
        <path
          className="fill-surface"
          d="M8.5 10.5 12 7.5l3.5 3V14h-2.2v-2.2h-2.6V14H8.5z"
        />
      </svg>
      <span className="font-display text-lg font-extrabold tracking-tight lg:text-xl">
        GamRent
      </span>
    </Link>
  )
}

export default Logo
