import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import './CourseManagement.css'

const CourseManagement = () => {
  const { courses, addCourse, updateCourse, deleteCourse } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    instructor: '',
    credits: 3,
    capacity: 30,
    schedule: [{ day: 'Monday', time: '', room: '' }]
  })

  const handleAddSchedule = () => {
    setFormData({
      ...formData,
      schedule: [...formData.schedule, { day: 'Monday', time: '', room: '' }]
    })
  }

  const handleRemoveSchedule = (index) => {
    setFormData({
      ...formData,
      schedule: formData.schedule.filter((_, i) => i !== index)
    })
  }

  const handleScheduleChange = (index, field, value) => {
    const newSchedule = [...formData.schedule]
    newSchedule[index] = { ...newSchedule[index], [field]: value }
    setFormData({ ...formData, schedule: newSchedule })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingCourse) {
      updateCourse(editingCourse.id, formData)
    } else {
      addCourse(formData)
    }
    
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      code: '',
      name: '',
      instructor: '',
      credits: 3,
      capacity: 30,
      schedule: [{ day: 'Monday', time: '', room: '' }]
    })
    setEditingCourse(null)
    setShowForm(false)
  }

  const handleEdit = (course) => {
    setEditingCourse(course)
    setFormData({
      code: course.code,
      name: course.name,
      instructor: course.instructor,
      credits: course.credits,
      capacity: course.capacity,
      schedule: course.schedule
    })
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      deleteCourse(id)
    }
  }

  return (
    <div className="course-management">
      <div className="page-header">
        <h1>Course Management</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : '+ Add Course'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>{editingCourse ? 'Edit Course' : 'Add New Course'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Course Code</label>
                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Course Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Instructor</label>
                <input
                  type="text"
                  value={formData.instructor}
                  onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Credits</label>
                <input
                  type="number"
                  min="1"
                  max="6"
                  value={formData.credits}
                  onChange={(e) => setFormData({ ...formData, credits: parseInt(e.target.value) })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Capacity</label>
                <input
                  type="number"
                  min="1"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
                  required
                />
              </div>
            </div>
            <div className="schedule-section">
              <label>Schedule</label>
              {formData.schedule.map((slot, index) => (
                <div key={index} className="schedule-row">
                  <select
                    value={slot.day}
                    onChange={(e) => handleScheduleChange(index, 'day', e.target.value)}
                    required
                  >
                    <option value="Monday">Monday</option>
                    <option value="Tuesday">Tuesday</option>
                    <option value="Wednesday">Wednesday</option>
                    <option value="Thursday">Thursday</option>
                    <option value="Friday">Friday</option>
                  </select>
                  <input
                    type="text"
                    placeholder="09:00-10:30"
                    value={slot.time}
                    onChange={(e) => handleScheduleChange(index, 'time', e.target.value)}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Room"
                    value={slot.room}
                    onChange={(e) => handleScheduleChange(index, 'room', e.target.value)}
                    required
                  />
                  {formData.schedule.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSchedule(index)}
                      className="btn-remove"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button type="button" onClick={handleAddSchedule} className="btn-add-schedule">
                + Add Schedule Slot
              </button>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingCourse ? 'Update Course' : 'Add Course'}
              </button>
              <button type="button" onClick={resetForm} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="courses-grid">
        {courses.map(course => (
          <div key={course.id} className="course-card">
            <div className="course-header">
              <h3>{course.code}</h3>
              <div className="course-actions">
                <button onClick={() => handleEdit(course)} className="btn-edit">Edit</button>
                <button onClick={() => handleDelete(course.id)} className="btn-delete">Delete</button>
              </div>
            </div>
            <h4>{course.name}</h4>
            <div className="course-info">
              <p><strong>Instructor:</strong> {course.instructor}</p>
              <p><strong>Credits:</strong> {course.credits}</p>
              <p><strong>Enrollment:</strong> {course.enrolled} / {course.capacity}</p>
            </div>
            <div className="course-schedule">
              <strong>Schedule:</strong>
              {course.schedule.map((slot, idx) => (
                <div key={idx} className="schedule-item">
                  {slot.day} {slot.time} - {slot.room}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CourseManagement

