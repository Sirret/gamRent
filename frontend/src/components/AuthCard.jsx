// centred card used by the login and register pages
function AuthCard({ title, children }) {
  return (
    <div className="page-container flex flex-1 items-center justify-center py-12">
      <div className="flex w-full max-w-auth flex-col gap-6 rounded-lg border border-line-strong bg-surface p-8">
        <h1 className="heading-page">{title}</h1>
        {children}
      </div>
    </div>
  )
}

export default AuthCard
