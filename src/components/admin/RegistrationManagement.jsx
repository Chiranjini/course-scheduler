import React from 'react'
import { useApp } from '../../context/AppContext'
import './RegistrationManagement.css'

const RegistrationManagement = () => {
  const { registrations, courses, unregisterCourse } = useApp()

  const getCourseInfo = (courseId) => {
    return courses.find(c => c.id === courseId) || {}
  }

  const handleUnregister = (studentId, courseId) => {
    if (window.confirm('Are you sure you want to remove this registration?')) {
      unregisterCourse(studentId, courseId)
    }
  }

  const groupedRegistrations = registrations.reduce((acc, reg) => {
    if (!acc[reg.studentId]) {
      acc[reg.studentId] = []
    }
    acc[reg.studentId].push(reg)
    return acc
  }, {})

  return (
    <div className="registration-management">
      <div className="page-header">
        <h1>Registration Management</h1>
        <div className="stats">
          <span>Total Registrations: {registrations.length}</span>
          <span>Unique Students: {Object.keys(groupedRegistrations).length}</span>
        </div>
      </div>

      {registrations.length === 0 ? (
        <div className="empty-state">
          <p>No registrations yet.</p>
        </div>
      ) : (
        <div className="registrations-container">
          {Object.entries(groupedRegistrations).map(([studentId, studentRegs]) => (
            <div key={studentId} className="student-registrations">
              <div className="student-header">
                <h2>Student ID: {studentId}</h2>
                <span className="course-count">{studentRegs.length} course(s)</span>
              </div>
              <div className="registrations-list">
                {studentRegs.map(reg => {
                  const course = getCourseInfo(reg.courseId)
                  return (
                    <div key={reg.id} className="registration-card">
                      <div className="registration-info">
                        <h3>{reg.courseCode} - {reg.courseName}</h3>
                        <div className="registration-details">
                          <p><strong>Instructor:</strong> {course.instructor || 'N/A'}</p>
                          <p><strong>Credits:</strong> {course.credits || 'N/A'}</p>
                          <p><strong>Status:</strong> <span className={`status ${reg.status}`}>{reg.status}</span></p>
                          <p><strong>Registered:</strong> {new Date(reg.registeredAt).toLocaleDateString()}</p>
                          {course.schedule && (
                            <div className="schedule-info">
                              <strong>Schedule:</strong>
                              {course.schedule.map((slot, idx) => (
                                <div key={idx} className="schedule-item">
                                  {slot.day} {slot.time} - {slot.room}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => handleUnregister(reg.studentId, reg.courseId)}
                        className="btn-remove-reg"
                      >
                        Remove Registration
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default RegistrationManagement

