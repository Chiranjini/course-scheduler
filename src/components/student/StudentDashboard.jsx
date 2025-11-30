import React from 'react'
import { Routes, Route, Navigate, NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import CourseSelection from './CourseSelection'
import MySchedule from './MySchedule'
import MyRegistrations from './MyRegistrations'
import './StudentDashboard.css'

const StudentDashboard = () => {
  const { user, logout } = useApp()
  const navigate = useNavigate()

  if (!user || user.role !== 'student') {
    return <Navigate to="/login" replace />
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="student-dashboard">
      <nav className="student-nav">
        <div className="nav-brand">
          <h2>Student Portal</h2>
        </div>
        <div className="nav-links">
          <NavLink to="/student/courses">Browse Courses</NavLink>
          <NavLink to="/student/schedule">My Schedule</NavLink>
          <NavLink to="/student/registrations">My Registrations</NavLink>
        </div>
        <div className="nav-user">
          <span>{user.name}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </nav>
      <main className="student-content">
        <Routes>
          <Route path="/" element={<Navigate to="/student/courses" replace />} />
          <Route path="courses" element={<CourseSelection />} />
          <Route path="schedule" element={<MySchedule />} />
          <Route path="registrations" element={<MyRegistrations />} />
        </Routes>
      </main>
    </div>
  )
}

export default StudentDashboard

