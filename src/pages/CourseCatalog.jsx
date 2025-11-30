import React, { useState, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import AppShell from '../components/layout/AppShell'
import './CourseCatalog.css'

const CourseCatalog = ({ role: propRole }) => {
  const { courses, addToPlan, user, showToast } = useApp()
  const effectiveRole = (propRole || (user && user.role) || 'student')
    .toString()
    .toLowerCase()

  // Department options (codes used in data)
  const departmentOptions = [
    { code: '', name: 'All Departments' },
    { code: 'CS', name: 'Computer Science' },
    { code: 'IT', name: 'Information Technology' },
    { code: 'ECE', name: 'Electronics & Communication' },
    { code: 'ME', name: 'Mechanical Engineering' },
    { code: 'CE', name: 'Civil Engineering' }
  ]

  // selectedDept is a department code ('' = all)
  const [selectedDept, setSelectedDept] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    department: '',
    credits: '',
    day: '',
    type: ''
  })
  const [sortBy, setSortBy] = useState('name')

  // Ensure courses is an array and has proper structure
  const safeCourses = useMemo(() => {
    if (!courses || !Array.isArray(courses)) return []
    return courses.map(course => ({
      ...course,
      sections: Array.isArray(course.sections) ? course.sections : []
    }))
  }, [courses])

  // Filter and sort courses
  const filteredCourses = useMemo(() => {
    if (!safeCourses || safeCourses.length === 0) return []

    let filtered = safeCourses.filter(course => {
      if (!course) return false

      const matchesSearch =
        (course.name &&
          course.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (course.code &&
          course.code.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (course.sections &&
          Array.isArray(course.sections) &&
          course.sections.some(
            s =>
              s &&
              s.instructor &&
              s.instructor.toLowerCase().includes(searchTerm.toLowerCase())
          ))

      const matchesDepartment =
        !filters.department || course.department === filters.department
      const matchesCredits =
        !filters.credits || course.credits === parseInt(filters.credits)
      const matchesDay =
        !filters.day ||
        (course.sections &&
          Array.isArray(course.sections) &&
          course.sections.some(s => s && s.day === filters.day))
      const matchesType = !filters.type || course.type === filters.type

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesCredits &&
        matchesDay &&
        matchesType
      )
    })

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return (a.name || '').localeCompare(b.name || '')
        case 'code':
          return (a.code || '').localeCompare(b.code || '')
        case 'credits':
          return (b.credits || 0) - (a.credits || 0)
        default:
          return 0
      }
    })

    return filtered
  }, [safeCourses, searchTerm, filters, sortBy])

  const handleAddToPlan = (courseId, sectionId) => {
    if (!user) {
      showToast('Please login first', 'error')
      return
    }
    const result = addToPlan(user.id, courseId, sectionId)
    if (!result || !result.success) {
      // Toast already shown in addToPlan
    }
  }

  const getTypeBadgeClass = type => {
    switch (type) {
      case 'Core':
        return 'badge-core'
      case 'Elective':
        return 'badge-elective'
      case 'Lab':
        return 'badge-lab'
      default:
        return ''
    }
  }

  // Decide which set of courses to render based on role and department
  const userDept = (user && user.department) || ''

  const displayedCourses = (() => {
    if (effectiveRole === 'admin') {
      // Admin: show all or filter by selected department code
      return selectedDept ? filteredCourses.filter(c => c.department === selectedDept) : filteredCourses
    }
    // Student: only show courses for their registered department
    if (userDept) {
      return filteredCourses.filter(c => c.department === userDept)
    }
    return filteredCourses
  })()

  return (
    <AppShell pageTitle="Course Catalog">
      <div className="course-catalog">
        <div className="catalog-filters">
          {effectiveRole === 'admin' && (
            <div className="admin-top-actions">
              <button
                className="add-course-btn"
                onClick={() =>
                  showToast('Add Course clicked (admin only)', 'info')
                }
              >
                Add New Course
              </button>
              <select
                value={selectedDept}
                onChange={e => setSelectedDept(e.target.value)}
                style={{ marginLeft: '12px' }}
              >
                {departmentOptions.map(d => (
                  <option key={d.code} value={d.code}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by name, code, or instructor..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-row">
            <select
              value={filters.department}
              onChange={e =>
                setFilters({ ...filters, department: e.target.value })
              }
            >
              {departmentOptions.map(d => (
                <option key={d.code} value={d.code}>
                  {d.name}
                </option>
              ))}
            </select>

            <select
              value={filters.credits}
              onChange={e =>
                setFilters({ ...filters, credits: e.target.value })
              }
            >
              <option value="">All Credits</option>
              <option value="2">2 Credits</option>
              <option value="3">3 Credits</option>
              <option value="4">4 Credits</option>
            </select>

            <select
              value={filters.day}
              onChange={e => setFilters({ ...filters, day: e.target.value })}
            >
              <option value="">All Days</option>
              <option value="Monday">Monday</option>
              <option value="Tuesday">Tuesday</option>
              <option value="Wednesday">Wednesday</option>
              <option value="Thursday">Thursday</option>
              <option value="Friday">Friday</option>
            </select>

            <select
              value={filters.type}
              onChange={e => setFilters({ ...filters, type: e.target.value })}
            >
              <option value="">All Types</option>
              <option value="Core">Core</option>
              <option value="Elective">Elective</option>
              <option value="Lab">Lab</option>
            </select>

            <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="name">Sort by Name</option>
              <option value="code">Sort by Code</option>
              <option value="credits">Sort by Credits</option>
            </select>
          </div>
        </div>

        <div className="courses-grid">
          {displayedCourses.length === 0 ? (
            <div className="empty-state">
              <p>No courses found matching your criteria.</p>
            </div>
          ) : (
            displayedCourses.map(course => (
              <div key={course.id} className="course-card">
                <div className="course-header">
                  <div>
                    <h3>{course.code}</h3>
                    <span
                      className={`type-badge ${getTypeBadgeClass(
                        course.type
                      )}`}
                    >
                      {course.type}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    <div className="course-credits">
                      {course.credits} Credits
                    </div>
                    {effectiveRole === 'admin' && (
                      <div className="course-admin-controls">
                        <button
                          className="edit-btn"
                          onClick={() =>
                            showToast(
                              `Edit clicked for ${course.code}`,
                              'info'
                            )
                          }
                        >
                          Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => {
                            if (window.confirm('Delete this course?')) {
                              showToast(
                                `Deleted ${course.code} (demo)`,
                                'success'
                              )
                            }
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <h4>{course.name}</h4>
                <p className="course-department">
                  Department: {course.department}
                </p>

                <div className="sections-list">
                  <strong>Sections:</strong>
                  {course.sections &&
                  Array.isArray(course.sections) &&
                  course.sections.length > 0 ? (
                    course.sections.map(section => (
                      <div key={section.id} className="section-item">
                        <div className="section-info">
                          <span className="section-id">{section.id}</span>
                          <span className="section-schedule">
                            {section.day} {section.time}
                          </span>
                          <span className="section-room">
                            Room: {section.room}
                          </span>
                          <span className="section-instructor">
                            {section.instructor}
                          </span>
                          <span className="section-capacity">
                            {section.enrolled || 0} /{' '}
                            {section.capacity || 0}
                          </span>
                        </div>
                        {effectiveRole === 'student' ? (
                          <button
                            onClick={() =>
                              handleAddToPlan(course.id, section.id)
                            }
                            className="add-to-plan-btn"
                            disabled={section.enrolled >= section.capacity}
                          >
                            {section.enrolled >= section.capacity
                              ? 'Full'
                              : 'Add to Plan'}
                          </button>
                        ) : (
                          <div className="admin-actions">
                            <button
                              className="edit-btn"
                              onClick={() =>
                                showToast(
                                  `Edit clicked for ${course.code}`,
                                  'info'
                                )
                              }
                            >
                              Edit Course
                            </button>
                            <button
                              className="delete-btn"
                              onClick={() => {
                                if (window.confirm('Delete this course?')) {
                                  showToast(
                                    `Deleted ${course.code} (demo)`,
                                    'success'
                                  )
                                }
                              }}
                            >
                              Delete Course
                            </button>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="no-sections">
                      No sections available
                      {/* For admin, sections are empty but admin controls are
                          shown at course-header level */}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AppShell>
  )
}

export default CourseCatalog
