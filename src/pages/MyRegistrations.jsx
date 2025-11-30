import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import AppShell from '../components/layout/AppShell'
import './MyRegistrations.css'

const MyRegistrations = () => {
  const { user, registrations, courses, registerCourse, dropCourse } = useApp()
  const [myRegistrations, setMyRegistrations] = useState([])

  useEffect(() => {
    if (!user || !user.id) {
      setMyRegistrations([])
      return
    }

    if (!registrations || !Array.isArray(registrations) || !courses || !Array.isArray(courses)) {
      setMyRegistrations([])
      return
    }

    const myRegs = registrations.filter(
      reg => reg && String(reg.studentId) === String(user.id)
    )

    const regsWithCourses = myRegs.map(reg => {
      if (!reg || !reg.courseId) return null
      const course = courses.find(c => c && c.id === reg.courseId)
      return course ? { ...reg, course } : null
    }).filter(Boolean)

    setMyRegistrations(regsWithCourses)
  }, [user, registrations, courses])

  const registeredCredits = myRegistrations
    .filter(r => r.status === 'registered')
    .reduce((sum, r) => sum + (r.course?.credits || 0), 0)

  const plannedCredits = myRegistrations
    .filter(r => r.status === 'planned')
    .reduce((sum, r) => sum + (r.course?.credits || 0), 0)

  const handleRegister = (registrationId) => {
    const reg = myRegistrations.find(r => r.id === registrationId)
    if (reg) {
      registerCourse(user.id, reg.courseId, reg.sectionId)
    }
  }

  const handleDrop = (registrationId) => {
    if (window.confirm('Are you sure you want to drop this course?')) {
      dropCourse(user.id, registrationId)
    }
  }

  if (!user || !user.id) {
    return (
      <AppShell pageTitle="My Registrations">
        <div className="empty-state">
          <p>Please log in to view your registrations.</p>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell pageTitle="My Registrations">
      <div className="registrations-page">
        <div className="credits-summary">
          <div className="credit-card">
            <span className="credit-label">Registered Credits</span>
            <span className="credit-value">{registeredCredits}</span>
            {registeredCredits < 12 && (
              <span className="credit-warning">⚠️ Minimum 12 credits required</span>
            )}
          </div>
          <div className="credit-card">
            <span className="credit-label">Planned Credits</span>
            <span className="credit-value">{plannedCredits}</span>
          </div>
          <div className="credit-card">
            <span className="credit-label">Total Credits</span>
            <span className="credit-value">{registeredCredits + plannedCredits}</span>
            {registeredCredits + plannedCredits > 21 && (
              <span className="credit-error">❌ Maximum 21 credits exceeded</span>
            )}
          </div>
        </div>

        {myRegistrations.length === 0 ? (
          <div className="empty-state">
            <p>You haven't registered for any courses yet.</p>
            <p>Browse the Course Catalog to add courses!</p>
          </div>
        ) : (
          <div className="registrations-list">
            <h3>All Registrations</h3>
            {myRegistrations.map(reg => (
              <div key={reg.id} className="registration-card">
                <div className="card-header">
                  <div>
                    <h4>{reg.courseCode} - {reg.courseName}</h4>
                    <span className={`status-badge ${reg.status}`}>
                      {reg.status}
                    </span>
                  </div>
                  <div className="course-credits">{reg.course.credits} Credits</div>
                </div>
                
                <div className="card-body">
                  <div className="section-details">
                    <div className="detail-item">
                      <strong>Section:</strong> {reg.sectionId}
                    </div>
                    <div className="detail-item">
                      <strong>Day:</strong> {reg.section.day}
                    </div>
                    <div className="detail-item">
                      <strong>Time:</strong> {reg.section.time}
                    </div>
                    <div className="detail-item">
                      <strong>Room:</strong> {reg.section.room}
                    </div>
                    <div className="detail-item">
                      <strong>Instructor:</strong> {reg.section.instructor}
                    </div>
                    <div className="detail-item">
                      <strong>Type:</strong> {reg.course.type}
                    </div>
                  </div>
                </div>

                <div className="card-footer">
                  {reg.status === 'planned' && (
                    <button
                      onClick={() => handleRegister(reg.id)}
                      className="action-btn register-btn"
                    >
                      Register
                    </button>
                  )}
                  <button
                    onClick={() => handleDrop(reg.id)}
                    className="action-btn drop-btn"
                  >
                    Drop
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  )
}

export default MyRegistrations

