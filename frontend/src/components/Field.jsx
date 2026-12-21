import { useId } from 'react'

const control = 'w-full rounded-sm border-thick bg-field px-3 py-3 text-base text-ink'

// label + input, select or textarea, with optional hint, error and counter
// as = 'input' | 'select' | 'textarea'; options go in children for a select
function Field({ label, as = 'input', id, hint, error, value, maxLength, children, ...rest }) {
  const autoId = useId()
  const fieldId = id || autoId
  const hintId = `${fieldId}-hint`
  const errorId = `${fieldId}-error`
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ')

  const props = {
    id: fieldId,
    value,
    maxLength,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy || undefined,
    className: `${control} ${error ? 'border-danger' : 'border-line-strong'}`,
    ...rest,
  }

  let input = <input {...props} />
  if (as === 'select') input = <select {...props}>{children}</select>
  if (as === 'textarea') input = <textarea {...props} />

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={fieldId} className="text-sm font-bold">{label}</label>
      {input}
      {hint && <p id={hintId} className="text-sm text-muted">{hint}</p>}
      {error && <p id={errorId} className="text-sm text-danger">{error}</p>}
      {as === 'textarea' && maxLength && (
        <p className="text-right text-xs text-muted">{(value || '').length} / {maxLength}</p>
      )}
    </div>
  )
}

export default Field
