import { useEffect } from 'react'
import Icon from './Icon'

const kinds = {
  success: { box: 'bg-sand-2 border-ink', icon: 'check', iconColor: 'text-ink', titleColor: 'text-ink', role: 'status' },
  error: { box: 'bg-danger-bg border-danger', icon: 'alert', iconColor: 'text-danger', titleColor: 'text-danger', role: 'alert' },
  info: { box: 'bg-surface border-line-strong', icon: 'info', iconColor: 'text-muted', titleColor: 'text-ink', role: 'status' },
}

// kind = 'success' | 'error' | 'info'
// success alerts close by themselves after 5 seconds when onDismiss is given
// children are for buttons under the text
function Alert({ kind = 'info', title, message, onDismiss, children }) {
  const k = kinds[kind]

  useEffect(() => {
    if (kind !== 'success' || !onDismiss) return
    const timer = setTimeout(onDismiss, 5000)
    return () => clearTimeout(timer)
  }, [kind, onDismiss])

  return (
    <div role={k.role} className={`flex w-full gap-3 rounded-md border-thick p-4 ${k.box}`}>
      <Icon name={k.icon} className={`size-6 ${k.iconColor}`} />
      <div className="flex flex-1 flex-col gap-1">
        {title && <p className={`font-bold ${k.titleColor}`}>{title}</p>}
        {message && <p className="text-muted">{message}</p>}
        {children && <div className="flex flex-wrap gap-3 pt-2">{children}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          className="inline-flex size-touch shrink-0 items-center justify-center self-start rounded-sm text-muted transition-press hover:text-ink"
        >
          <Icon name="close" className="size-6" />
        </button>
      )}
    </div>
  )
}

export default Alert
