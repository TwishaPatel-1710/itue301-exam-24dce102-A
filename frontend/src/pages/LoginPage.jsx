import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import './LoginPage.css'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('customer')
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()

    login({ email }, 'demo-token', role)
    navigate('/my-parcels')
  }

  return (
    <main className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <p className="eyebrow">WELCOME TO SWIFTPARCEL</p>
        <h1>Log in to your account</h1>
        <p className="login-form__description">
          Use any email and password to try the temporary demo login.
        </p>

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

        <label className="login-form__field">
          <span>Role (temporary testing)</span>
          <select value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="customer">Customer</option>
            <option value="agent">Agent</option>
          </select>
        </label>

        <button className="button button-primary login-form__submit" type="submit">
          Log in
        </button>
      </form>
    </main>
  )
}

export default LoginPage
