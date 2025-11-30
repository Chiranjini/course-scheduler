import React, { useState, useEffect } from 'react'
import './AuthSystem.css'

const generateCaptcha = () => Math.floor(1000 + Math.random() * 9000).toString()

const AuthSystem = () => {
  // State management
  const [isLogin, setIsLogin] = useState(true) // true = Login form, false = Signup form
  const [loginData, setLoginData] = useState({ email: '', password: '' })
  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState({ type: '', text: '' })
  const [loggedInUser, setLoggedInUser] = useState(null)
  const [captchaValue, setCaptchaValue] = useState(generateCaptcha())
  const [captchaInput, setCaptchaInput] = useState('')

  // Initialize localStorage with empty users array if it doesn't exist
  useEffect(() => {
    if (!localStorage.getItem('users')) {
      localStorage.setItem('users', JSON.stringify([]))
    }
  }, [])

  const validatePassword = (password) => {
    const errors = []
    
    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long')
    }
    
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter')
    }
    
    if (!/[0-9]/.test(password)) {
      errors.push('Password must contain at least one number')
    }
    
    if (!/[@#$!]/.test(password)) {
      errors.push('Password must contain at least one special character (@, #, $, !)')
    }
    
    return errors
  }

  const validateSignup = () => {
    const newErrors = {}

    if (!signupData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!signupData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!signupData.password) {
      newErrors.password = 'Password is required'
    } else {
      const passwordErrors = validatePassword(signupData.password)
      if (passwordErrors.length > 0) {
        newErrors.password = passwordErrors[0]
      }
    }

    if (!signupData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (signupData.password !== signupData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateLogin = () => {
    const newErrors = {}

    if (!loginData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!loginData.password) {
      newErrors.password = 'Password is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSignup = (e) => {
    e.preventDefault()
    setMessage({ type: '', text: '' })

    if (!validateSignup()) {
      return
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]')

    const existingUser = users.find(user => user.email === signupData.email)
    if (existingUser) {
      setMessage({ type: 'error', text: 'Account already exists' })
      return
    }

    const newUser = {
      name: signupData.name,
      email: signupData.email,
      password: signupData.password
    }

    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))

    setMessage({ type: 'success', text: 'Account created successfully. Please login.' })
    
    setSignupData({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    })
    setErrors({})

    setTimeout(() => {
      setIsLogin(true)
      setMessage({ type: '', text: '' })
    }, 2000)
  }

  const handleLogin = (e) => {
    e.preventDefault()
    setMessage({ type: '', text: '' })

    if (!validateLogin()) {
      return
    }

    // ✅ NEW: require CAPTCHA to be solved
    if (captchaInput.trim() !== captchaValue) {
      setMessage({ type: 'error', text: 'Incorrect CAPTCHA, please try again.' })
      setCaptchaValue(generateCaptcha())
      setCaptchaInput('')
      return
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]')

    const user = users.find(u => u.email === loginData.email)

    if (!user) {
      setMessage({ type: 'error', text: 'Account not found. Please sign up.' })
      return
    }

    if (user.password !== loginData.password) {
      setMessage({ type: 'error', text: 'Incorrect password.' })
      return
    }

    setMessage({ type: 'success', text: 'Login successful!' })
    setLoggedInUser(user)
    
    setLoginData({ email: '', password: '' })
    setErrors({})
    setCaptchaValue(generateCaptcha())
    setCaptchaInput('') // reset captcha after success
  }

  const handleLogout = () => {
    setLoggedInUser(null)
    setLoginData({ email: '', password: '' })
    setMessage({ type: '', text: '' })
    setCaptchaValue(generateCaptcha())
    setCaptchaInput('')
  }

  const switchForm = () => {
    setIsLogin(!isLogin)
    setErrors({})
    setMessage({ type: '', text: '' })
    setSignupData({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    })
    setLoginData({ email: '', password: '' })
    setCaptchaValue(generateCaptcha())
    setCaptchaInput('') // reset when switching forms
  }

  if (loggedInUser) {
    return (
      <div className="auth-container">
        <div className="auth-card welcome-card">
          <h1>Welcome, {loggedInUser.name}!</h1>
          <p className="welcome-message">You have successfully logged in.</p>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>{isLogin ? 'Login' : 'Sign Up'}</h1>

        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        {isLogin ? (
          <form onSubmit={handleLogin} className="auth-form">
            <div className="form-group">
              <label htmlFor="login-email">Email</label>
              <input
                id="login-email"
                type="email"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                placeholder="Enter your email"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                placeholder="Enter your password"
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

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
                onChange={(e) => { setCaptchaInput(e.target.value); if (e.target.value) setMessage({ type: '', text: '' }) }}
                placeholder="Enter the number shown above"
                className={errors.captcha ? 'error' : ''}
              />
            </div>

            <button
              type="submit"
              className="submit-button"
              disabled={!loginData.email || !loginData.password}
            >
              Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="auth-form">
            <div className="form-group">
              <label htmlFor="signup-name">Name</label>
              <input
                id="signup-name"
                type="text"
                value={signupData.name}
                onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                placeholder="Enter your name"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="signup-email">Email</label>
              <input
                id="signup-email"
                type="email"
                value={signupData.email}
                onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                placeholder="Enter your email"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="signup-password">Password</label>
              <input
                id="signup-password"
                type="password"
                value={signupData.password}
                onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                placeholder="Enter your password"
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
              {signupData.password && !errors.password && (
                <div className="password-requirements">
                  <small>Password must contain: 8+ chars, 1 uppercase, 1 number, 1 special (@, #, $, !)</small>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="signup-confirm-password">Confirm Password</label>
              <input
                id="signup-confirm-password"
                type="password"
                value={signupData.confirmPassword}
                onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                placeholder="Confirm your password"
                className={errors.confirmPassword ? 'error' : ''}
              />
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>

            <button
              type="submit"
              className="submit-button"
              disabled={!signupData.name || !signupData.email || !signupData.password || !signupData.confirmPassword}
            >
              Sign Up
            </button>
          </form>
        )}

        <div className="switch-form">
          {isLogin ? (
            <p>
              Don't have an account?{' '}
              <button type="button" onClick={switchForm} className="switch-button">
                Sign up
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button type="button" onClick={switchForm} className="switch-button">
                Login
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default AuthSystem
