import React from 'react'
import { useApp } from '../context/AppContext'
import AppShell from '../components/layout/AppShell'
import './Profile.css'

const Profile = () => {
  const { user } = useApp()

  if (!user) {
    return (
      <AppShell pageTitle="Profile">
        <div className="empty-state">
          <p>Please log in to view your profile.</p>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell pageTitle="Profile">
      <div className="profile-page">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="profile-info">
              <h2>{user.name}</h2>
              <p className="profile-role">{user.role}</p>
            </div>
          </div>

          <div className="profile-details">
            <div className="detail-row">
              <span className="detail-label">Student ID:</span>
              <span className="detail-value">{user.id}</span>
            </div>
            {user.email && (
              <div className="detail-row">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{user.email}</span>
              </div>
            )}
            {user.department && (
              <div className="detail-row">
                <span className="detail-label">Department:</span>
                <span className="detail-value">{user.department}</span>
              </div>
            )}
            {user.yearSem && (
              <div className="detail-row">
                <span className="detail-label">Year & Semester:</span>
                <span className="detail-value">{user.yearSem}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}

export default Profile

