import { useEffect, useRef } from 'react'
import Button from './Button'

// "are you sure?" box; show it with {open && <ConfirmDialog ... />}
// Esc or Cancel calls onCancel
function ConfirmDialog({ title, message, confirmLabel, loading = false, onConfirm, onCancel }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      onClose={onCancel}
      aria-labelledby="confirm-title"
      className="m-auto w-full max-w-dialog rounded-lg bg-surface p-6 text-ink shadow-float backdrop:bg-ink/50"
    >
      <div className="flex flex-col gap-4">
        <h2 id="confirm-title" className="heading-panel">{title}</h2>
        {message && <p className="text-muted">{message}</p>}
        <div className="flex flex-wrap justify-end gap-3 pt-2">
          <Button variant="quiet" onClick={() => dialogRef.current.close()}>Cancel</Button>
          <Button variant="danger" loading={loading} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </dialog>
  )
}

export default ConfirmDialog
