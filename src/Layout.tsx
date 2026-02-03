import { useState, useEffect, useRef, type ReactNode } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './App.css'
import { useAuth } from './AuthContext'

type LayoutProps = {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const navigate = useNavigate()
  const { isAuthenticated, role, name, logout } = useAuth()
  const [showDropdown, setShowDropdown] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const handleLoginClick = () => {
    navigate('/login', { state: { from: window.location.pathname } })
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showDropdown])

  const handleLogout = () => {
    logout()
    setShowDropdown(false)
    navigate('/')
  }

  return (
    <div className="fuji36-app">
      <header className="fuji36-header">
        <div className="fuji36-header-inner">
          <div className="fuji36-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
            Fuji36
          </div>
          <nav className="fuji36-nav">
            <Link to="/solutions">Solutions</Link>
            <Link to="/who-we-serve">Who we serve</Link>
            <Link to="/value">Value</Link>
            <Link to="/insights">Insights</Link>
            <Link to="/about">About</Link>
            {isAuthenticated && role === 'patient' && (
              <Link to="/patient-care-board">My Care Plan</Link>
            )}
            {isAuthenticated && role === 'therapist' && (
              <Link to="/therapist-care-board">Manage Patients</Link>
            )}
          </nav>
          <div className="fuji36-header-cta">
            <div className="user-icon-wrapper" ref={dropdownRef}>
              <button
                className="user-icon-button"
                onClick={() => {
                  if (isAuthenticated) {
                    setShowDropdown(!showDropdown)
                  } else {
                    handleLoginClick()
                  }
                }}
                aria-label={isAuthenticated ? 'User menu' : 'Login'}
              >
                <svg
                  className="user-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
                  <path
                    d="M6 21c0-3.314 2.686-6 6-6s6 2.686 6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
                {isAuthenticated && role && (
                  <span className="user-icon-badge">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </span>
                )}
              </button>

              {isAuthenticated && showDropdown && (
                <div className="user-dropdown">
                  <div className="user-dropdown-header">
                    <div className="user-dropdown-avatar">
                      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
                        <path
                          d="M6 21c0-3.314 2.686-6 6-6s6 2.686 6 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                        />
                      </svg>
                    </div>
                    <div className="user-dropdown-info">
                      <div className="user-dropdown-name">{name}</div>
                      <div className="user-dropdown-role">{role}</div>
                    </div>
                  </div>
                  <div className="user-dropdown-divider"></div>
                  <div className="user-dropdown-menu">
                    <button className="user-dropdown-item" onClick={handleLogout}>
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="fuji36-footer">
        <div className="footer-top">
          <div>
            <div className="fuji36-logo">Fuji36</div>
            <p>AI‑powered care for physical and mental health.</p>
          </div>
          <div className="footer-links">
            <div>
              <h4>Business</h4>
              <a href="#employers">Employers</a>
              <a href="#health-plans">Health Plans</a>
              <a href="#consultants">Consultants &amp; Brokers</a>
              <a href="#unions">Unions</a>
            </div>
            <div>
              <h4>Members</h4>
              <a href="#individuals">Individuals</a>
              <a href="#stories">Member Stories</a>
            </div>
            <div>
              <h4>Company</h4>
              <a href="#mission">Our Mission</a>
              <a href="#careers">Careers</a>
              <a href="#trust">Trust Center</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Fuji36. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#terms">Terms</a>
            <a href="#privacy">Privacy</a>
            <a href="#cookies">Cookie Preferences</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

