import Button from './Button'

// previous / page x of y / next; hidden when there is only one page
function Pager({ page, pages, onPageChange }) {
  if (pages <= 1) return null

  return (
    <nav aria-label="Pages" className="flex items-center justify-between gap-6 md:justify-center">
      <Button variant="quiet" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        Previous
      </Button>
      <p className="font-bold">Page {page} of {pages}</p>
      <Button variant="secondary" disabled={page >= pages} onClick={() => onPageChange(page + 1)}>
        Next
      </Button>
    </nav>
  )
}

export default Pager
