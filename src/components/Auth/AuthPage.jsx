import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AuthPage.css'

const generateCaptcha = () => Math.floor(1000 + Math.random() * 9000).toString()

const AuthPage = ({ onLoginSuccess, adminMode = false }) => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('login') // 'login' or 'signup'
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Login form state
  const [loginData, setLoginData] = useState({
    emailOrId: '',
    password: '',
    rememberMe: false
  })
  const [loginErrors, setLoginErrors] = useState({})
  const [loginCaptcha, setLoginCaptcha] = useState(generateCaptcha())
  const [loginCaptchaInput, setLoginCaptchaInput] = useState('')

  // Signup form state
  const [signupData, setSignupData] = useState({
    fullName: '',
    studentId: '',
    email: '',
    department: '',
    yearSem: '',
    password: '',
    confirmPassword: '',
    role: 'Student',
    agreeToTerms: false
  })
  const [signupErrors, setSignupErrors] = useState({})
  const [passwordValidation, setPasswordValidation] = useState({
    minLength: false,
    hasUpper: false,
    hasLower: false,
    hasNumber: false,
    hasSpecial: false,
    noSpaces: true
  })

  // Validate password and update validation state
  const validatePasswordLive = (password) => {
    setPasswordValidation({
      minLength: password.length >= 8,
      hasUpper: /[A-Z]/.test(password),
      hasLower: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecial: /[@#$!%^&*(),.?":{}|<>]/.test(password),
      noSpaces: !/\s/.test(password)
    })
  }

  // Validate login form
  const validateLogin = () => {
    const errors = {}
    if (!loginData.emailOrId.trim()) {
      errors.emailOrId = adminMode ? 'Admin ID is required' : 'Email or Student ID is required'
    }
    if (!loginData.password) {
      errors.password = 'Password is required'
    }
    setLoginErrors(errors)
    return Object.keys(errors).length === 0
  }

  // Validate signup form
  const validateSignup = () => {
    const errors = {}
    
    if (!signupData.fullName.trim()) errors.fullName = 'Full Name is required'
    if (!signupData.studentId.trim()) {
      errors.studentId = signupData.role === 'Admin' ? 'Admin ID is required' : 'Student ID is required'
    }
    if (!signupData.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupData.email)) {
      errors.email = 'Invalid email format'
    }
    if (!signupData.department) errors.department = 'Department is required'
    if (!signupData.yearSem) errors.yearSem = 'Year & Semester is required'
    if (!signupData.password) {
      errors.password = 'Password is required'
    } else {
      const allValid = Object.values(passwordValidation).every(v => v === true)
      if (!allValid) {
        errors.password = 'Password does not meet all requirements'
      }
    }
    if (signupData.password !== signupData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }
    if (!signupData.agreeToTerms) {
      errors.agreeToTerms = 'You must agree to Terms & Conditions'
    }

    setSignupErrors(errors)
    return Object.keys(errors).length === 0
  }

  // Check if signup form can be submitted
  const canSubmitSignup = () => {
    return (
      signupData.fullName &&
      signupData.studentId &&
      signupData.email &&
      signupData.department &&
      signupData.yearSem &&
      signupData.password &&
      signupData.confirmPassword &&
      Object.values(passwordValidation).every(v => v === true) &&
      signupData.password === signupData.confirmPassword &&
      signupData.agreeToTerms &&
      !isSubmitting
    )
  }

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault()
    if (!validateLogin() || isSubmitting) return

    // ✅ Require numeric CAPTCHA before submitting
    if (loginCaptchaInput.trim() !== loginCaptcha) {
      setLoginErrors(prev => ({
        ...prev,
        general: 'Incorrect CAPTCHA, please try again'
      }))
      // regenerate and clear input for retry
      setLoginCaptcha(generateCaptcha())
      setLoginCaptchaInput('')
      return
    }

    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const user = users.find(u => 
      u.email === loginData.emailOrId || 
      u.studentId === loginData.emailOrId
    )

    if (user && user.password === loginData.password) {
      // Save remember me
      if (loginData.rememberMe) {
        localStorage.setItem('rememberedUser', JSON.stringify({
          emailOrId: loginData.emailOrId,
          rememberMe: true
        }))
      }

      const userData = {
        id: user.studentId || user.id,
        role: user.role || 'Student',
        name: user.fullName || user.name,
        department: user.department,
        yearSem: user.yearSem,
        email: user.email
      }
      
      onLoginSuccess(userData)

      // optional: reset captcha state after successful login
      setLoginCaptcha(generateCaptcha())
      setLoginCaptchaInput('')

      setTimeout(() => {
        navigate('/home', { replace: true })
      }, 300)
    } else {
      setLoginErrors({ 
        general: 'Invalid email/ID or password' 
      })
    }

    setIsSubmitting(false)
  }

  // Handle signup
  const handleSignup = async (e) => {
    e.preventDefault()
    if (!validateSignup() || isSubmitting) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const users = JSON.parse(localStorage.getItem('users') || '[]')

    const existing = users.find(u => 
      u.email === signupData.email || 
      u.studentId === signupData.studentId
    )

    if (existing) {
      setSignupErrors({ 
        general: signupData.role === 'Admin' ? 'Email or Admin ID already exists' : 'Email or Student ID already exists'
      })
      setIsSubmitting(false)
      return
    }

    const newUser = {
      fullName: signupData.fullName,
      studentId: signupData.studentId,
      email: signupData.email,
      department: signupData.department,
      yearSem: signupData.yearSem,
      password: signupData.password,
      role: signupData.role
    }

    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))

    alert('Account created successfully! Please login.')
    setActiveTab('login')
    setIsSubmitting(false)
    
    setSignupData({
      fullName: '',
      studentId: '',
      email: '',
      department: '',
      yearSem: '',
      password: '',
      confirmPassword: '',
      role: 'Student',
      agreeToTerms: false
    })
    setPasswordValidation({
      minLength: false,
      hasUpper: false,
      hasLower: false,
      hasNumber: false,
      hasSpecial: false,
      noSpaces: true
    })
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-tabs">
          <button
            className={`tab-button ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button
            className={`tab-button ${activeTab === 'signup' ? 'active' : ''}`}
            onClick={() => setActiveTab('signup')}
          >
            Sign Up
          </button>
        </div>

        <div className="auth-content">
          {activeTab === 'login' ? (
            <form onSubmit={handleLogin} className="auth-form">
              <h2>Login to Course Scheduler</h2>
              
              {loginErrors.general && (
                <div className="error-message">{loginErrors.general}</div>
              )}

              <div className="form-group">
                <label>{adminMode ? 'Admin ID' : 'Email or Student ID'}</label>
                <input
                  type="text"
                  value={loginData.emailOrId}
                  onChange={(e) => setLoginData({ ...loginData, emailOrId: e.target.value })}
                  placeholder={adminMode ? 'Enter admin ID' : 'Enter email or student ID'}
                  disabled={isSubmitting}
                />
                {loginErrors.emailOrId && (
                  <span className="field-error">{loginErrors.emailOrId}</span>
                )}
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  placeholder="Enter password"
                  disabled={isSubmitting}
                />
                {loginErrors.password && (
                  <span className="field-error">{loginErrors.password}</span>
                )}
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={loginData.rememberMe}
                    onChange={(e) => setLoginData({ ...loginData, rememberMe: e.target.checked })}
                    disabled={isSubmitting}
                  />
                  Remember me
                </label>
              </div>

              {/* Numeric CAPTCHA */}
              <div className="form-group captcha-group">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <div className="captcha-display" style={{ padding: '8px 12px', background: '#f0f0f0', borderRadius: 4, fontFamily: 'monospace', fontSize: '18px', letterSpacing: '4px' }}>
                    {loginCaptcha}
                  </div>
                  <button type="button" className="refresh-captcha" onClick={() => { setLoginCaptcha(generateCaptcha()); setLoginCaptchaInput('') }}>
                    Refresh
                  </button>
                </div>
                <input
                  type="text"
                  value={loginCaptchaInput}
                  onChange={(e) => setLoginCaptchaInput(e.target.value)}
                  placeholder="Enter the number shown above"
                  disabled={isSubmitting}
                />
              </div>

              <button
                type="submit"
                className="submit-button"
                disabled={
                  !loginData.emailOrId ||
                  !loginData.password ||
                  isSubmitting
                }
              >
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignup} className="auth-form">
              <h2>Create Account</h2>

              {signupErrors.general && (
                <div className="error-message">{signupErrors.general}</div>
              )}

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={signupData.fullName}
                  onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
                  placeholder="Enter full name"
                  disabled={isSubmitting}
                />
                {signupErrors.fullName && (
                  <span className="field-error">{signupErrors.fullName}</span>
                )}
              </div>

              <div className="form-group">
                <label>{signupData.role === 'Admin' ? 'Admin ID' : 'Student ID'}</label>
                <input
                  type="text"
                  value={signupData.studentId}
                  onChange={(e) => setSignupData({ ...signupData, studentId: e.target.value })}
                  placeholder={signupData.role === 'Admin' ? 'Enter admin ID' : 'Enter student ID'}
                  disabled={isSubmitting}
                />
                {signupErrors.studentId && (
                  <span className="field-error">{signupErrors.studentId}</span>
                )}
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={signupData.email}
                  onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                  placeholder="Enter email"
                  disabled={isSubmitting}
                />
                {signupErrors.email && (
                  <span className="field-error">{signupErrors.email}</span>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Department</label>
                  <select
                    value={signupData.department}
                    onChange={(e) => setSignupData({ ...signupData, department: e.target.value })}
                    disabled={isSubmitting}
                  >
                    <option value="">Select Department</option>
                    <option value="CS">Computer Science</option>
                    <option value="IT">Information Technology</option>
                    <option value="ECE">Electronics & Communication</option>
                    <option value="ME">Mechanical Engineering</option>
                    <option value="CE">Civil Engineering</option>
                  </select>
                  {signupErrors.department && (
                    <span className="field-error">{signupErrors.department}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Year & Semester</label>
                  <select
                    value={signupData.yearSem}
                    onChange={(e) => setSignupData({ ...signupData, yearSem: e.target.value })}
                    disabled={isSubmitting}
                  >
                    <option value="">Select</option>
                    <option value="1-1">Year 1, Semester 1</option>
                    <option value="1-2">Year 1, Semester 2</option>
                    <option value="2-1">Year 2, Semester 1</option>
                    <option value="2-2">Year 2, Semester 2</option>
                    <option value="3-1">Year 3, Semester 1</option>
                    <option value="3-2">Year 3, Semester 2</option>
                    <option value="4-1">Year 4, Semester 1</option>
                    <option value="4-2">Year 4, Semester 2</option>
                  </select>
                  {signupErrors.yearSem && (
                    <span className="field-error">{signupErrors.yearSem}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={signupData.password}
                  onChange={(e) => {
                    setSignupData({ ...signupData, password: e.target.value })
                    validatePasswordLive(e.target.value)
                  }}
                  placeholder="Enter password"
                  disabled={isSubmitting}
                />
                {signupErrors.password && (
                  <span className="field-error">{signupErrors.password}</span>
                )}
                
                {signupData.password && (
                  <div className="password-validation">
                    <div className={passwordValidation.minLength ? 'valid' : 'invalid'}>
                      ✓ Minimum 8 characters
                    </div>
                    <div className={passwordValidation.hasUpper ? 'valid' : 'invalid'}>
                      ✓ One uppercase letter
                    </div>
                    <div className={passwordValidation.hasLower ? 'valid' : 'invalid'}>
                      ✓ One lowercase letter
                    </div>
                    <div className={passwordValidation.hasNumber ? 'valid' : 'invalid'}>
                      ✓ One number
                    </div>
                    <div className={passwordValidation.hasSpecial ? 'valid' : 'invalid'}>
                      ✓ One special character
                    </div>
                    <div className={passwordValidation.noSpaces ? 'valid' : 'invalid'}>
                      ✓ No spaces
                    </div>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  value={signupData.confirmPassword}
                  onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                  placeholder="Confirm password"
                  disabled={isSubmitting}
                />
                {signupErrors.confirmPassword && (
                  <span className="field-error">{signupErrors.confirmPassword}</span>
                )}
              </div>

              <div className="form-group">
                <label>Role</label>
                <select
                  value={signupData.role}
                  onChange={(e) => setSignupData({ ...signupData, role: e.target.value })}
                  disabled={isSubmitting}
                >
                  <option value="Student">Student</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={signupData.agreeToTerms}
                    onChange={(e) => setSignupData({ ...signupData, agreeToTerms: e.target.checked })}
                    disabled={isSubmitting}
                  />
                  I agree to Terms & Conditions
                </label>
                {signupErrors.agreeToTerms && (
                  <span className="field-error">{signupErrors.agreeToTerms}</span>
                )}
              </div>

              <button
                type="submit"
                className="submit-button"
                disabled={!canSubmitSignup()}
              >
                {isSubmitting ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default AuthPage
