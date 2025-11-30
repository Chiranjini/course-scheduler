import React from 'react'
import { Routes, Route, Navigate, NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import CourseManagement from './CourseManagement'
import RegistrationManagement from './RegistrationManagement'
import ConflictResolution from './ConflictResolution'
import './AdminDashboard.css'

const AdminDashboard = () => {
  const { user, logout } = useApp()
  const navigate = useNavigate()

  const roleIsAdmin = user && user.role && String(user.role).toLowerCase() === 'admin'
  if (!user || !roleIsAdmin) {
    return <Navigate to="/auth/admin" replace />
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="admin-dashboard">
      <nav className="admin-nav">
        <div className="nav-brand">
          <h2>Admin Dashboard</h2>
        </div>
        <div className="nav-links">
          <NavLink to="/admin/courses">Courses</NavLink>
          <NavLink to="/admin/registrations">Registrations</NavLink>
          <NavLink to="/admin/conflicts">Conflicts</NavLink>
        </div>
        <div className="nav-user">
          <span>{user.name}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </nav>
      <main className="admin-content">
        <Routes>
          <Route path="/" element={<Navigate to="/admin/courses" replace />} />
          <Route path="courses" element={<CourseManagement />} />
          <Route path="registrations" element={<RegistrationManagement />} />
          <Route path="conflicts" element={<ConflictResolution />} />
        </Routes>
      </main>
    </div>
  )
}

export default AdminDashboard

