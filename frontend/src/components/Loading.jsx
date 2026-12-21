// ring spinner; with reduced motion it stops spinning and shows text
// inButton: takes the button's text colour and hides the text
function Loading({ inButton = false }) {
  const ring = inButton ? 'border-current border-t-transparent' : 'border-line border-t-clay'

  return (
    <span role={inButton ? undefined : 'status'} className="inline-flex items-center gap-2">
      <span aria-hidden="true" className={`size-6 shrink-0 rounded-full border-2 ${ring} motion-safe:animate-spin`} />
      {!inButton && (
        <span className="sr-only text-sm text-muted motion-reduce:not-sr-only">Loading…</span>
      )}
    </span>
  )
}

export default Loading
