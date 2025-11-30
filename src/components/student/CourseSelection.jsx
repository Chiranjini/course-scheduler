import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import './CourseSelection.css'

const CourseSelection = () => {
  const { courses, registerCourse, user, checkScheduleConflict } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterInstructor, setFilterInstructor] = useState('')
  const [message, setMessage] = useState({ type: '', text: '' })

  const handleRegister = (courseId) => {
    if (!user || !user.id) {
      setMessage({ type: 'error', text: 'Please log in to register for courses' })
      return
    }
    
    const result = registerCourse(user.id, courseId)
    
    if (result.success) {
      setMessage({ type: 'success', text: result.message })
    } else {
      setMessage({ type: 'error', text: result.message })
    }

    setTimeout(() => setMessage({ type: '', text: '' }), 3000)
  }

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.code.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesInstructor = !filterInstructor || course.instructor === filterInstructor
    
    return matchesSearch && matchesInstructor
  })

  const instructors = [...new Set(courses.map(c => c.instructor))]

  const getAvailabilityStatus = (course) => {
    if (course.enrolled >= course.capacity) {
      return { status: 'full', text: 'Full', color: '#f44336' }
    }
    const remaining = course.capacity - course.enrolled
    if (remaining <= 5) {
      return { status: 'limited', text: `Only ${remaining} spots left`, color: '#ff9800' }
    }
    return { status: 'available', text: 'Available', color: '#4caf50' }
  }

  return (
    <div className="course-selection">
      <div className="page-header">
        <h1>Browse Courses</h1>
      </div>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search courses by name or code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-box">
          <select
            value={filterInstructor}
            onChange={(e) => setFilterInstructor(e.target.value)}
            className="filter-select"
          >
            <option value="">All Instructors</option>
            {instructors.map(instructor => (
              <option key={instructor} value={instructor}>{instructor}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="courses-grid">
        {filteredCourses.length === 0 ? (
          <div className="empty-state">
            <p>No courses found matching your criteria.</p>
          </div>
        ) : (
          filteredCourses.map(course => {
            const availability = getAvailabilityStatus(course)
            const conflict = checkScheduleConflict(user.id, course.id)
            
            return (
              <div key={course.id} className="course-card">
                <div className="course-header">
                  <div>
                    <h3>{course.code}</h3>
                    <h4>{course.name}</h4>
                  </div>
                  <span 
                    className="availability-badge"
                    style={{ backgroundColor: availability.color }}
                  >
                    {availability.text}
                  </span>
                </div>
                
                <div className="course-info">
                  <p><strong>Instructor:</strong> {course.instructor}</p>
                  <p><strong>Credits:</strong> {course.credits}</p>
                  <p><strong>Enrollment:</strong> {course.enrolled} / {course.capacity}</p>
                </div>

                <div className="course-schedule">
                  <strong>Schedule:</strong>
                  {course.schedule.map((slot, idx) => (
                    <div key={idx} className="schedule-item">
                      <span className="schedule-day">{slot.day}</span>
                      <span className="schedule-time">{slot.time}</span>
                      <span className="schedule-room">{slot.room}</span>
                    </div>
                  ))}
                </div>

                {conflict && (
                  <div className="conflict-warning">
                    ⚠️ Schedule conflict detected
                  </div>
                )}

                <button
                  onClick={() => handleRegister(course.id)}
                  disabled={course.enrolled >= course.capacity || !!conflict}
                  className={`register-btn ${course.enrolled >= course.capacity || conflict ? 'disabled' : ''}`}
                >
                  {course.enrolled >= course.capacity 
                    ? 'Course Full' 
                    : conflict 
                    ? 'Has Conflict' 
                    : 'Register'}
                </button>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default CourseSelection

