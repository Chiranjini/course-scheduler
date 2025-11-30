import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import AppShell from '../components/layout/AppShell'
import './MySchedule.css'

const MySchedule = () => {
  const { user, registrations, courses, registerCourse, dropCourse, checkScheduleConflict } = useApp()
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

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
  const timeSlots = Array.from({ length: 11 }, (_, i) => `${8 + i}:00-${9 + i}:00`)

  const getCourseForSlot = (day, timeSlot) => {
    return myRegistrations.find(reg => {
      if (!reg || !reg.section) return false
      if (!reg.section.day || reg.section.day !== day) return false
      if (!reg.section.time || !timeSlot) return false
      
      try {
        const [slotStart, slotEnd] = timeSlot.split('-')
        const [sectionStart, sectionEnd] = reg.section.time.split('-')
        
        if (!slotStart || !slotEnd || !sectionStart || !sectionEnd) return false
        
        return timeOverlaps(sectionStart.trim(), sectionEnd.trim(), slotStart.trim(), slotEnd.trim())
      } catch (e) {
        console.error('Error checking time overlap:', e)
        return false
      }
    })
  }

  const timeOverlaps = (start1, end1, start2, end2) => {
    const timeToMinutes = (time) => {
      const [h, m] = time.split(':').map(Number)
      return h * 60 + m
    }
    const s1 = timeToMinutes(start1)
    const e1 = timeToMinutes(end1)
    const s2 = timeToMinutes(start2)
    const e2 = timeToMinutes(end2)
    return (s1 < e2 && s2 < e1)
  }

  const getCourseColor = (courseId) => {
    const colors = ['#2d5016', '#3d6b1f', '#4a7c2a', '#5a8f35', '#6ba045', '#7ab34f']
    return colors[courseId % colors.length]
  }

  const totalCredits = myRegistrations
    .filter(r => r.status === 'registered')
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
      <AppShell pageTitle="My Schedule">
        <div className="empty-schedule">
          <p>Please log in to view your schedule.</p>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell pageTitle="My Schedule">
      <div className="schedule-page">
        <div className="schedule-stats">
          <div className="stat-card">
            <span className="stat-label">Total Courses</span>
            <span className="stat-value">{myRegistrations.length}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Total Credits</span>
            <span className="stat-value">{totalCredits}</span>
          </div>
        </div>

        {myRegistrations.length === 0 ? (
          <div className="empty-schedule">
            <p>You haven't added any courses to your schedule yet.</p>
            <p>Browse the Course Catalog to add courses!</p>
          </div>
        ) : (
          <>
            <div className="schedule-container">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th className="time-header">Time</th>
                    {days.map(day => (
                      <th key={day} className="day-header">{day.substring(0, 3)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {timeSlots.map((timeSlot, idx) => (
                    <tr key={idx}>
                      <td className="time-cell">{timeSlot.split('-')[0]}</td>
                      {days.map(day => {
                        const reg = getCourseForSlot(day, timeSlot)
                        return (
                          <td key={day} className="schedule-cell">
                            {reg ? (
                              <div
                                className="course-block"
                                style={{ backgroundColor: getCourseColor(reg.courseId) }}
                              >
                                <div className="block-code">{reg.courseCode}</div>
                                <div className="block-name">{reg.courseName}</div>
                                <div className="block-room">{reg.section.room}</div>
                                <div className="block-time">{reg.section.time}</div>
                                {reg.status === 'planned' && (
                                  <div className="planned-badge">Planned</div>
                                )}
                              </div>
                            ) : (
                              <span className="empty-slot">-</span>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="registrations-list">
              <h3>My Courses</h3>
              {myRegistrations.map(reg => {
                const conflict = reg.status === 'planned' 
                  ? checkScheduleConflict(user.id, reg.courseId, reg.sectionId)
                  : null
                
                return (
                  <div key={reg.id} className={`registration-item ${conflict ? 'has-conflict' : ''}`}>
                    <div className="reg-info">
                      <div className="reg-header">
                        <strong>{reg.courseCode}</strong> - {reg.courseName}
                        <span className={`status-badge ${reg.status}`}>
                          {reg.status}
                        </span>
                      </div>
                      <div className="reg-details">
                        <span>{reg.section.day} {reg.section.time}</span>
                        <span>Room: {reg.section.room}</span>
                        <span>{reg.course.credits} Credits</span>
                      </div>
                      {conflict && (
                        <div className="conflict-warning">
                          ⚠️ Conflict: {conflict}
                        </div>
                      )}
                    </div>
                    <div className="reg-actions">
                      {reg.status === 'planned' && (
                        <button
                          onClick={() => handleRegister(reg.id)}
                          className="action-btn register-btn"
                          disabled={!!conflict}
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
                )
              })}
            </div>
          </>
        )}
      </div>
    </AppShell>
  )
}

export default MySchedule

