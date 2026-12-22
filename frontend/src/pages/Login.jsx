import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AuthCard from '../components/AuthCard'
import Field from '../components/Field'
import Button from '../components/Button'
import Alert from '../components/Alert'

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state && location.state.from

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login(email, password)
      navigate(from || (user.role === 'landlord' ? '/dashboard' : '/'), { replace: true })
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <AuthCard title="Log in">
      {error && <Alert kind="error" title="Could not log you in" message={error} onDismiss={() => setError('')} />}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Field label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label="Password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" size="lg" loading={loading} className="w-full">Log in</Button>
      </form>
      <p className="text-muted">
        New here? <Link to="/register" state={location.state} className="text-link">Create an account</Link>
      </p>
    </AuthCard>
  )
}

export default Login
