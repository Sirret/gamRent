import { useState } from 'react'

// text cut to 2 lines, with "Show more" only when some of it is hidden
function ExpandableText({ text }) {
  const [open, setOpen] = useState(false)
  const [cut, setCut] = useState(false)

  // checks after each render whether the 2 line clamp hides anything
  const measure = (el) => {
    if (el && !open) setCut(el.scrollHeight > el.clientHeight)
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <p ref={measure} className={`whitespace-pre-line ${open ? '' : 'line-clamp-2'}`}>{text}</p>
      {cut && (
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="text-link text-sm">
          {open ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  )
}

export default ExpandableText
