import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import './LoginPage.css'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/v1/auth/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        },
      )
      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Unable to log in. Please try again.')
        return
      }

      login(data.customer, data.token, data.customer.role)
      navigate(data.customer.role === 'agent' ? '/agent' : '/my-parcels')
    } catch {
      setError('Unable to connect to the server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <p className="eyebrow">WELCOME TO SWIFTPARCEL</p>
        <h1>Log in to your account</h1>
        <p className="login-form__description">
          Sign in to manage your deliveries.
        </p>

        {location.state?.registrationSuccess && (
          <p className="login-form__success" role="status">
            Registration successful. You can now log in.
          </p>
        )}

        <label className="login-form__field">
          <span>Email</span>
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        <label className="login-form__field">
          <span>Password</span>
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>

        {error && <p className="login-form__error" role="alert">{error}</p>}

        <button
          className="button button-primary login-form__submit"
          type="submit"
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Log in'}
        </button>

        <p className="login-form__link">
          Don&apos;t have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </main>
  )
}

export default LoginPage
