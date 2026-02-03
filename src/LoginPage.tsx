import { useState } from 'react'
import type { FormEventHandler } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'
import type { UserRole } from './AuthContext'
import './App.css'

const roles: UserRole[] = ['admin', 'user', 'guest', 'patient', 'therapist']

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation() as { state?: { from?: string } }

  const [name, setName] = useState('')
  const [role, setRole] = useState<UserRole>('guest')

  const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    login(name || 'Anonymous', role)

    const from = location.state?.from
    let target: string

    // Strong role-based defaults
    if (role === 'therapist') {
      target = '/therapist-care-board'
    } else if (role === 'patient') {
      target = '/patient-care-board'
    } else if (role === 'admin') {
      target = '/dashboard'
    } else if (from && from !== '/login') {
      // For user/guest, respect where they came from (if meaningful)
      target = from
    } else {
      target = '/'
    }

    navigate(target, { replace: true })
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Sign in to Fuji36</h1>
        <p className="auth-subtitle">
          Choose a role to explore the experience. In a real deployment, this will connect to
          your C# .NET Core identity provider.
        </p>
        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            <span>Name</span>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            <span>Role</span>
            <select value={role} onChange={(e) => setRole(e.target.value as UserRole)}>
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="primary auth-submit">
            Continue
          </button>
        </form>
        <div className="auth-roles-info">
          <h2>Available roles</h2>
          <ul>
            <li>
              <strong>Admin</strong> – manage programs, providers, and reporting.
            </li>
            <li>
              <strong>User</strong> – standard member experience for employees.
            </li>
            <li>
              <strong>Guest</strong> – limited access, preview mode.
            </li>
            <li>
              <strong>Patient</strong> – focused on treatment plans and progress.
            </li>
            <li>
              <strong>Therapist</strong> – view and manage assigned patients.
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

