// shown when a list has nothing in it; children is the action button
function EmptyState({ title, message, children }) {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      {message && <p className="text-muted">{message}</p>}
      {children}
    </div>
  )
}

export default EmptyState
