import React from 'react'
import { useApp } from '../context/AppContext'
import AppShell from '../components/layout/AppShell'
import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  const { user, courses, registrations } = useApp()

  const myRegistrations = (registrations && Array.isArray(registrations) && user?.id) 
    ? registrations.filter(r => r && String(r.studentId) === String(user.id))
    : []

  const registeredCount = myRegistrations.filter(r => r.status === 'registered').length
  const plannedCount = myRegistrations.filter(r => r.status === 'planned').length

  return (
    <AppShell pageTitle="Home">
      <div className="home-page">
        <div className="welcome-section">
          <h2>Welcome back, {user?.name || 'Student'}!</h2>
          <p>Manage your course schedule and registrations</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-info">
              <span className="stat-value">{courses.length}</span>
              <span className="stat-label">Available Courses</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <span className="stat-value">{registeredCount}</span>
              <span className="stat-label">Registered Courses</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-info">
              <span className="stat-value">{plannedCount}</span>
              <span className="stat-label">Planned Courses</span>
            </div>
          </div>
        </div>

        <div className="quick-actions">
          <h3>Quick Actions</h3>
          <div className="actions-grid">
            {user?.role && String(user.role).toLowerCase() === 'admin' ? (
              <>
                <Link to="/admin" className="action-card">
                  <div className="action-icon">🛠️</div>
                  <div className="action-title">Manage Course Listings</div>
                  <div className="action-desc">Add, edit or remove courses and sections</div>
                </Link>
                <Link to="/admin/registrations" className="action-card">
                  <div className="action-icon">📋</div>
                  <div className="action-title">Handle Registrations</div>
                  <div className="action-desc">Approve, reject or view registration requests</div>
                </Link>
                <Link to="/admin/conflicts" className="action-card">
                  <div className="action-icon">⚠️</div>
                  <div className="action-title">Resolve Scheduling Conflicts</div>
                  <div className="action-desc">View and resolve timetable conflicts</div>
                </Link>
              </>
            ) : (
              <>
                <Link to="/catalog" className="action-card">
                  <div className="action-icon">🔍</div>
                  <div className="action-title">Browse Courses</div>
                  <div className="action-desc">Search and filter available courses</div>
                </Link>
                <Link to="/schedule" className="action-card">
                  <div className="action-icon">🗓️</div>
                  <div className="action-title">My Schedule</div>
                  <div className="action-desc">View your weekly timetable</div>
                </Link>
                <Link to="/registrations" className="action-card">
                  <div className="action-icon">🎓</div>
                  <div className="action-title">My Registrations</div>
                  <div className="action-desc">Manage your course registrations</div>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}

export default Home

