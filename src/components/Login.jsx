import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import './Login.css'

const generateCaptcha = () => Math.floor(1000 + Math.random() * 9000).toString()

const Login = ({ role: propRole }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState(propRole || 'student')
  const [error, setError] = useState('')
  const [captchaValue, setCaptchaValue] = useState(generateCaptcha())
  const [captchaInput, setCaptchaInput] = useState('')

  const { login } = useApp()
  const navigate = useNavigate()

  const handleCaptchaChange = (value) => {
    setCaptchaInput(value)
    if (value) setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!username || !password) {
      setError('Please enter both username and password')
      return
    }

    // require numeric captcha
    if (captchaInput.trim() !== captchaValue) {
      setError('Incorrect CAPTCHA, please try again')
      setCaptchaValue(generateCaptcha())
      setCaptchaInput('')
      return
    }

    // Simple authentication (demo)
    const user = login(username, password, role)

    // If your login() can fail, you can check:
    // if (!user) {
    //   setError('Invalid username or password')
    //   return
    // }

    if (role === 'admin') {
      navigate('/admin')
    } else {
      navigate('/student')
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Course Scheduling Platform</h1>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{role === 'admin' ? 'Email or Admin ID' : 'Email or Student ID'}</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={role === 'admin' ? 'Enter admin ID or email' : 'Enter student ID or email'}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          {!propRole && (
            <div className="form-group">
              <label>Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="student">Student</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          )}

          {/* Numeric CAPTCHA */}
          <div className="form-group" style={{ marginTop: '10px', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <div style={{ padding: '8px 12px', background: '#f0f0f0', borderRadius: 4, fontFamily: 'monospace', fontSize: '18px', letterSpacing: '4px' }}>
                {captchaValue}
              </div>
              <button type="button" onClick={() => { setCaptchaValue(generateCaptcha()); setCaptchaInput('') }}>
                Refresh
              </button>
            </div>
            <input
              type="text"
              value={captchaInput}
              onChange={(e) => handleCaptchaChange(e.target.value)}
              placeholder="Enter the number shown above"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button
            type="submit"
            className="login-button"
          >
            Login
          </button>
        </form>

        <div className="login-info">
          <p>Demo: Use any username/password to login</p>
          <p style={{ marginTop: '10px' }}>
            <a href="/auth" style={{ color: '#667eea', textDecoration: 'underline' }}>
              Try the Login/Signup System
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
