import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Lock, Phone, ArrowRight } from 'lucide-react'
import Logo from '../components/Logo.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { authService } from '../services/auth.js'
import './Auth.css'

export default function Register() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '', phone: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match')
      return
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    setLoading(true)
    try {
      await authService.register({
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone,
      })
      await login(form.email, form.password)
      navigate('/member')
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card auth-card-wide">
        <Link to="/" className="auth-logo">
          <Logo />
        </Link>
        <h1>Create Account</h1>
        <p className="auth-sub">Join MusclePower Gym and start your fitness journey</p>

        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            <User size={18} />
            <input name="name" type="text" placeholder="Full name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            <Mail size={18} />
            <input name="email" type="email" placeholder="Email address" value={form.email} onChange={handleChange} required />
          </label>
          <div className="auth-row">
            <label>
              <Lock size={18} />
              <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
            </label>
            <label>
              <Lock size={18} />
              <input name="confirmPassword" type="password" placeholder="Confirm password" value={form.confirmPassword} onChange={handleChange} required />
            </label>
          </div>
          <label>
            <Phone size={18} />
            <input name="phone" type="tel" placeholder="Phone number (optional)" value={form.phone} onChange={handleChange} />
          </label>
          <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Account'} <ArrowRight size={18} />
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
