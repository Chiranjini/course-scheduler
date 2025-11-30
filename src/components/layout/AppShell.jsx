import React, { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import './AppShell.css'

const AppShell = ({ children, pageTitle }) => {
  const { user, logout } = useApp()
  const location = useLocation()
  const navigate = useNavigate()

  // If no user, redirect to auth
  useEffect(() => {
    if (!user) {
      const savedUser = localStorage.getItem('user')
      if (!savedUser) {
        navigate('/auth', { replace: true })
      }
    }
  }, [user, navigate])

  const handleLogout = () => {
    logout()
    navigate('/auth')
  }

  const menuItems = [
    { path: '/home', label: 'Home', icon: '🏠' },
    { path: '/catalog', label: 'Course Catalog', icon: '📚' },
    { path: '/schedule', label: 'My Schedule', icon: '🗓️' },
    { path: '/registrations', label: 'My Registrations', icon: '🎓' },
    { path: '/profile', label: 'Profile', icon: '👤' }
  ]

  if (user?.role === 'Admin') {
    menuItems.push({ path: '/admin', label: 'Admin Panel', icon: '🛠️' })
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1 className="app-title">Course Scheduler</h1>
        </div>
        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <header className="top-header">
          <h2 className="page-title">{pageTitle}</h2>
          <div className="user-info">
            <div className="user-avatar">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="user-details">
              <span className="user-name">{user?.name || 'User'}</span>
              <span className="user-id">{user?.id || ''}</span>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </header>
        <div className="page-content">
          {children}
        </div>
      </main>
    </div>
  )
}

export default AppShell

