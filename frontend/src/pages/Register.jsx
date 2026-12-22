import { useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AuthCard from '../components/AuthCard'
import Field from '../components/Field'
import Button from '../components/Button'
import Alert from '../components/Alert'

const roles = [
  { value: 'renter', title: "I'm looking for a place", text: 'Browse places and send inquiries' },
  { value: 'landlord', title: 'I have a place to let', text: 'Post rooms or flats and get inquiries' },
]

function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const from = location.state && location.state.from

  const [form, setForm] = useState({
    role: searchParams.get('role') === 'landlord' ? 'landlord' : 'renter',
    name: '',
    email: '',
    phone: '',
    password: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = { ...form }
      if (!data.phone.trim()) delete data.phone
      const user = await register(data)
      navigate(from || (user.role === 'landlord' ? '/dashboard' : '/'), { replace: true })
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <AuthCard title="Create an account">
      {error && <Alert kind="error" title="Could not create your account" message={error} onDismiss={() => setError('')} />}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-2 text-sm font-bold">What brings you here?</legend>
          {roles.map((role) => {
            const selected = form.role === role.value
            return (
              <label
                key={role.value}
                className={`flex cursor-pointer flex-col gap-1 rounded-md border-thick p-4 transition-press ${selected ? 'border-ink bg-sand-2' : 'border-line-strong bg-field hover:border-ink'}`}
              >
                <input
                  type="radio"
                  name="role"
                  value={role.value}
                  checked={selected}
                  onChange={update('role')}
                  className="sr-only"
                />
                <span className="font-bold">{role.title}</span>
                <span className="text-sm text-muted">{role.text}</span>
              </label>
            )
          })}
        </fieldset>

        <Field label="Name" autoComplete="name" required value={form.name} onChange={update('name')} />
        <Field label="Email" type="email" autoComplete="email" required value={form.email} onChange={update('email')} />
        <Field
          label="Phone (optional)"
          type="tel"
          autoComplete="tel"
          hint="7 digits, can start with +220"
          value={form.phone}
          onChange={update('phone')}
        />
        <Field
          label="Password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          hint="At least 8 characters"
          value={form.password}
          onChange={update('password')}
        />
        <Button type="submit" size="lg" loading={loading} className="w-full">Create account</Button>
      </form>
      <p className="text-muted">
        Already have an account? <Link to="/login" state={location.state} className="text-link">Log in</Link>
      </p>
    </AuthCard>
  )
}

export default Register
