import React from 'react'
import { useApp } from '../../context/AppContext'
import './MyRegistrations.css'

const MyRegistrations = () => {
  const { user, registrations, courses, unregisterCourse } = useApp()

  const myRegistrations = registrations.filter(
    reg => reg.studentId === user.id
  )

  const getCourseInfo = (courseId) => {
    return courses.find(c => c.id === courseId) || {}
  }

  const handleUnregister = (courseId) => {
    if (window.confirm('Are you sure you want to drop this course?')) {
      const result = unregisterCourse(user.id, courseId)
      if (result.success) {
        alert('Successfully dropped the course')
      }
    }
  }

  const totalCredits = myRegistrations.reduce((sum, reg) => {
    const course = getCourseInfo(reg.courseId)
    return sum + (course.credits || 0)
  }, 0)

  if (myRegistrations.length === 0) {
    return (
      <div className="my-registrations">
        <div className="page-header">
          <h1>My Registrations</h1>
        </div>
        <div className="empty-state">
          <p>You haven't registered for any courses yet.</p>
          <p>Browse courses to start registering!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="my-registrations">
      <div className="page-header">
        <h1>My Registrations</h1>
        <div className="registration-stats">
          <span>{myRegistrations.length} Course(s)</span>
          <span>{totalCredits} Total Credits</span>
        </div>
      </div>

      <div className="registrations-grid">
        {myRegistrations.map(reg => {
          const course = getCourseInfo(reg.courseId)
          return (
            <div key={reg.id} className="registration-card">
              <div className="card-header">
                <div>
                  <h3>{reg.courseCode}</h3>
                  <h4>{reg.courseName}</h4>
                </div>
                <span className={`status-badge ${reg.status}`}>
                  {reg.status}
                </span>
              </div>
              
              <div className="card-body">
                <div className="info-row">
                  <span className="info-label">Instructor:</span>
                  <span className="info-value">{course.instructor || 'N/A'}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Credits:</span>
                  <span className="info-value">{course.credits || 'N/A'}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Registered:</span>
                  <span className="info-value">
                    {new Date(reg.registeredAt).toLocaleDateString()}
                  </span>
                </div>
                
                {course.schedule && course.schedule.length > 0 && (
                  <div className="schedule-section">
                    <strong>Schedule:</strong>
                    {course.schedule.map((slot, idx) => (
                      <div key={idx} className="schedule-badge">
                        {slot.day} {slot.time} - {slot.room}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="card-footer">
                <button
                  onClick={() => handleUnregister(reg.courseId)}
                  className="drop-btn"
                >
                  Drop Course
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default MyRegistrations

