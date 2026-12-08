
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import './SignIn.css'

function SignIn() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!email || !password) {
      alert('Please enter your email and password.')
      return
    }

    alert('Sign in form submitted. Authentication will be connected later.')
  }

  return (
    <main className="signin-page">
      <div className="signin-card">
        <Link to="/" className="signin-back">← Back to Home</Link>

        <div className="signin-heading">
          <h1>Welcome Back!</h1>
          <p>Sign in to continue to CampusFind</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="signin-email">Email Address</label>
          <input
            id="signin-email"
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <div className="signin-password-heading">
            <label htmlFor="signin-password">Password</label>
            <button type="button" className="signin-forgot">
              Forgot Password?
            </button>
          </div>

          <div className="signin-password-field">
            <input
              id="signin-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <button type="submit" className="signin-submit">
            Sign In
          </button>
        </form>

        <div className="signin-divider"><span>OR</span></div>

        <button type="button" className="signin-google">
          Continue with Google
        </button>

        <p className="signin-register">
          Don't have an account? <Link to="/register">Sign Up</Link>
        </p>
      </div>
    </main>
  )
}

export default SignIn
