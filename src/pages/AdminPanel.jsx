import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import AppShell from '../components/layout/AppShell'
import './AdminPanel.css'

const AdminPanel = () => {
  const { user, courses, registrations, addCourse, updateCourse, deleteCourse, addSection } = useApp()
  const [activeTab, setActiveTab] = useState('courses')
  const [showAddCourse, setShowAddCourse] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)
  const [courseForm, setCourseForm] = useState({
    code: '',
    name: '',
    credits: 3,
    type: 'Core',
    department: 'CS'
  })
  const [filterDept, setFilterDept] = useState('')

  const roleIsAdmin = user && user.role && String(user.role).toLowerCase() === 'admin'
  if (!user || !roleIsAdmin) {
    return (
      <AppShell pageTitle="Admin Panel">
        <div className="access-denied">
          <p>Access denied. Admin privileges required.</p>
        </div>
      </AppShell>
    )
  }

  const handleAddCourse = (e) => {
    e.preventDefault()
    addCourse({
      ...courseForm,
      sections: []
    })
    setCourseForm({
      code: '',
      name: '',
      credits: 3,
      type: 'Core',
      department: 'CS'
    })
    setShowAddCourse(false)
  }

  const handleAddSection = (courseId) => {
    const sectionData = {
      day: 'Monday',
      time: '09:00-10:30',
      room: 'C101',
      instructor: 'Dr. Instructor',
      capacity: 30,
      enrolled: 0
    }
    addSection(courseId, sectionData)
  }

  const handleDeleteCourse = (courseId) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      deleteCourse(courseId)
    }
  }

  return (
    <AppShell pageTitle="Admin Panel">
      <div className="admin-panel">
        <div className="admin-tabs">
          <button
            className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`}
            onClick={() => setActiveTab('courses')}
          >
            Manage Courses
          </button>
          <button
            className={`tab-btn ${activeTab === 'sections' ? 'active' : ''}`}
            onClick={() => setActiveTab('sections')}
          >
            Manage Sections
          </button>
          <button
            className={`tab-btn ${activeTab === 'students' ? 'active' : ''}`}
            onClick={() => setActiveTab('students')}
          >
            View Enrollments
          </button>
        </div>

        {activeTab === 'courses' && (
          <div className="admin-content">
            <div className="admin-header">
              <h3>Course Management</h3>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <button
                  onClick={() => setShowAddCourse(!showAddCourse)}
                  className="add-btn"
                >
                  {showAddCourse ? 'Cancel' : '+ Add Course'}
                </button>
                <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)}>
                  <option value="">All Departments</option>
                  <option value="CS">CS</option>
                  <option value="IT">IT</option>
                  <option value="ECE">ECE</option>
                  <option value="ME">ME</option>
                  <option value="CE">CE</option>
                </select>
              </div>
            </div>

            {showAddCourse && (
              <form onSubmit={handleAddCourse} className="course-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Course Code</label>
                    <input
                      type="text"
                      value={courseForm.code}
                      onChange={(e) => setCourseForm({ ...courseForm, code: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Course Name</label>
                    <input
                      type="text"
                      value={courseForm.name}
                      onChange={(e) => setCourseForm({ ...courseForm, name: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Credits</label>
                    <input
                      type="number"
                      min="1"
                      max="6"
                      value={courseForm.credits}
                      onChange={(e) => setCourseForm({ ...courseForm, credits: parseInt(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Type</label>
                    <select
                      value={courseForm.type}
                      onChange={(e) => setCourseForm({ ...courseForm, type: e.target.value })}
                    >
                      <option value="Core">Core</option>
                      <option value="Elective">Elective</option>
                      <option value="Lab">Lab</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Department</label>
                    <select
                      value={courseForm.department}
                      onChange={(e) => setCourseForm({ ...courseForm, department: e.target.value })}
                    >
                      <option value="CS">CS</option>
                      <option value="IT">IT</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="submit-btn">Add Course</button>
              </form>
            )}

            <div className="courses-list">
              {courses
                .filter(course => !filterDept || course.department === filterDept)
                .map(course => (
                <div key={course.id} className="course-admin-card">
                  <div className="course-admin-header">
                    <div>
                      <h4>{course.code} - {course.name}</h4>
                      <span className="course-meta">
                        {course.credits} Credits | {course.type} | {course.department}
                      </span>
                    </div>
                    <div className="course-actions">
                      <button
                        onClick={() => handleAddSection(course.id)}
                        className="action-btn add-section-btn"
                      >
                        Add Section
                      </button>
                      <button
                        onClick={() => handleDeleteCourse(course.id)}
                        className="action-btn delete-btn"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <div className="sections-admin">
                    <strong>Sections ({course.sections.length}):</strong>
                    {course.sections.map(section => (
                      <div key={section.id} className="section-admin-item">
                        <span>{section.id}</span>
                        <span>{section.day} {section.time}</span>
                        <span>Room: {section.room}</span>
                        <span>{section.instructor}</span>
                        <span>{section.enrolled}/{section.capacity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div className="admin-content">
            <h3>Student Enrollments</h3>
            <div className="enrollments-list">
              {courses.map(course => (
                <div key={course.id} className="enrollment-card">
                  <h4>{course.code} - {course.name}</h4>
                  {course.sections.map(section => {
                    const sectionRegs = registrations.filter(
                      r => r.courseId === course.id && 
                           r.sectionId === section.id && 
                           r.status === 'registered'
                    )
                    return (
                      <div key={section.id} className="section-enrollment">
                        <strong>{section.id}:</strong> {sectionRegs.length} students
                        <div className="students-list">
                          {sectionRegs.map(reg => (
                            <div key={reg.id} className="student-item">
                              Student ID: {reg.studentId}
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  )
}

export default AdminPanel

