import { Link } from 'react-router-dom'
import Loading from './Loading'

const base = 'inline-flex items-center justify-center gap-2 rounded-md px-5 font-bold transition-press'
const press = 'motion-safe:active:scale-97'

const variants = {
  primary: 'bg-clay text-white hover:bg-clay-dark',
  secondary: 'bg-surface text-ink border-thick border-ink hover:bg-sand',
  quiet: 'bg-surface text-ink border-thick border-line-strong hover:border-ink',
  dark: 'bg-ink text-paper hover:bg-muted',
  onDark: 'bg-paper text-ink',
  danger: 'bg-danger text-white hover:bg-danger/90',
}

const sizes = {
  md: 'min-h-touch',
  lg: 'min-h-button-lg text-md',
}

const disabledLook = 'bg-sand text-faint border-thick border-line cursor-not-allowed'

// one button for the whole site
// to = router link, href = normal link (tel: etc), otherwise a <button>
// className is for layout only, e.g. w-full
function Button({ variant = 'primary', size = 'md', type = 'button', loading = false, disabled = false, to, href, icon, className = '', children, ...rest }) {
  const look = disabled ? disabledLook : `${variants[variant]} ${press}`
  const classes = `${base} ${sizes[size]} ${look} ${className}`
  const content = (
    <>
      {loading ? <Loading inButton /> : icon}
      {children}
    </>
  )

  if (to) {
    return <Link to={to} className={classes} {...rest}>{content}</Link>
  }

  if (href) {
    return <a href={href} className={classes} {...rest}>{content}</a>
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={classes}
      {...rest}
    >
      {content}
    </button>
  )
}

export default Button
