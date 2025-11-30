import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

// Sample courses with exact names as specified
const initialCourses = [
  {
    id: 1,
    code: 'CS301',
    name: 'Object Oriented Programming',
    credits: 3,
    type: 'Core',
    department: 'CS',
    sections: [
      {
        id: 'CS301-A',
        day: 'Monday',
        time: '09:00-10:30',
        room: 'C101',
        instructor: 'Dr. Smith',
        capacity: 30,
        enrolled: 15
      },
      {
        id: 'CS301-B',
        day: 'Wednesday',
        time: '09:00-10:30',
        room: 'C101',
        instructor: 'Dr. Smith',
        capacity: 30,
        enrolled: 20
      }
    ]
  },
  {
    id: 2,
    code: 'CS302',
    name: 'Data Analytics and Visualization',
    credits: 3,
    type: 'Elective',
    department: 'CS',
    sections: [
      {
        id: 'CS302-A',
        day: 'Tuesday',
        time: '10:00-11:30',
        room: 'C205',
        instructor: 'Dr. Johnson',
        capacity: 25,
        enrolled: 18
      }
    ]
  },
  {
    id: 3,
    code: 'CS303',
    name: 'Mathematical Optimization',
    credits: 3,
    type: 'Core',
    department: 'CS',
    sections: [
      {
        id: 'CS303-A',
        day: 'Monday',
        time: '14:00-15:30',
        room: 'C301',
        instructor: 'Dr. Williams',
        capacity: 35,
        enrolled: 28
      }
    ]
  },
  {
    id: 4,
    code: 'CS304',
    name: 'Artificial Intelligence and Machine Learning',
    credits: 4,
    type: 'Core',
    department: 'CS',
    sections: [
      {
        id: 'CS304-A',
        day: 'Tuesday',
        time: '13:00-15:00',
        room: 'C401',
        instructor: 'Dr. Brown',
        capacity: 30,
        enrolled: 25
      },
      {
        id: 'CS304-B',
        day: 'Thursday',
        time: '13:00-15:00',
        room: 'C401',
        instructor: 'Dr. Brown',
        capacity: 30,
        enrolled: 22
      }
    ]
  },
  {
    id: 5,
    code: 'CS305',
    name: 'Front End Development Frameworks',
    credits: 3,
    type: 'Elective',
    department: 'CS',
    sections: [
      {
        id: 'CS305-A',
        day: 'Wednesday',
        time: '11:00-12:30',
        room: 'C201',
        instructor: 'Dr. Davis',
        capacity: 25,
        enrolled: 22
      }
    ]
  },
  {
    id: 6,
    code: 'CS306',
    name: 'Research Methodology, Ethics & Scientific Writing',
    credits: 2,
    type: 'Core',
    department: 'CS',
    sections: [
      {
        id: 'CS306-A',
        day: 'Friday',
        time: '09:00-10:30',
        room: 'C102',
        instructor: 'Dr. Wilson',
        capacity: 40,
        enrolled: 35
      }
    ]
  },
  {
    id: 7,
    code: 'CS307',
    name: 'Operating Systems',
    credits: 3,
    type: 'Core',
    department: 'CS',
    sections: [
      {
        id: 'CS307-A',
        day: 'Monday',
        time: '11:00-12:30',
        room: 'C301',
        instructor: 'Dr. Martinez',
        capacity: 30,
        enrolled: 28
      },
      {
        id: 'CS307-B',
        day: 'Wednesday',
        time: '11:00-12:30',
        room: 'C301',
        instructor: 'Dr. Martinez',
        capacity: 30,
        enrolled: 20
      }
    ]
  },
  {
    id: 8,
    code: 'CS308',
    name: 'Database Management Systems',
    credits: 3,
    type: 'Core',
    department: 'CS',
    sections: [
      {
        id: 'CS308-A',
        day: 'Thursday',
        time: '10:00-11:30',
        room: 'C205',
        instructor: 'Dr. Anderson',
        capacity: 30,
        enrolled: 24
      },
      {
        id: 'CS308-B',
        day: 'Thursday',
        time: '14:00-15:30',
        room: 'C205',
        instructor: 'Dr. Anderson',
        capacity: 30,
        enrolled: 18
      }
    ]
  }
  ,
  // Information Technology (IT)
  {
    id: 9,
    code: '24IT2101',
    name: 'Web Technologies',
    credits: 3,
    type: 'Core',
    department: 'IT',
    sections: [
      { id: '24IT2101-A', day: 'Monday', time: '09:00-10:30', room: 'IT201', instructor: 'Dr. Allen', capacity: 40, enrolled: 10 }
    ]
  },
  {
    id: 10,
    code: '24IT2202',
    name: 'Cloud Computing Fundamentals',
    credits: 3,
    type: 'Core',
    department: 'IT',
    sections: [
      { id: '24IT2202-A', day: 'Tuesday', time: '10:00-11:30', room: 'IT202', instructor: 'Dr. Baker', capacity: 35, enrolled: 8 }
    ]
  },
  {
    id: 11,
    code: '24IT2303',
    name: 'Cyber Security Essentials',
    credits: 3,
    type: 'Core',
    department: 'IT',
    sections: [
      { id: '24IT2303-A', day: 'Wednesday', time: '11:00-12:30', room: 'IT203', instructor: 'Dr. Carter', capacity: 30, enrolled: 5 }
    ]
  },

  // Electronics & Communication (ECE)
  {
    id: 12,
    code: '24EC2101',
    name: 'Digital Signal Processing',
    credits: 3,
    type: 'Core',
    department: 'ECE',
    sections: [
      { id: '24EC2101-A', day: 'Monday', time: '14:00-15:30', room: 'E101', instructor: 'Dr. Evans', capacity: 30, enrolled: 12 }
    ]
  },
  {
    id: 13,
    code: '24EC2202',
    name: 'Communication Systems',
    credits: 3,
    type: 'Core',
    department: 'ECE',
    sections: [
      { id: '24EC2202-A', day: 'Tuesday', time: '13:00-14:30', room: 'E102', instructor: 'Dr. Foster', capacity: 30, enrolled: 9 }
    ]
  },
  {
    id: 14,
    code: '24EC2303',
    name: 'Embedded Systems',
    credits: 3,
    type: 'Core',
    department: 'ECE',
    sections: [
      { id: '24EC2303-A', day: 'Wednesday', time: '09:00-10:30', room: 'E103', instructor: 'Dr. Green', capacity: 25, enrolled: 7 }
    ]
  },

  // Mechanical Engineering (ME)
  {
    id: 15,
    code: '24ME2101',
    name: 'Engineering Thermodynamics',
    credits: 3,
    type: 'Core',
    department: 'ME',
    sections: [
      { id: '24ME2101-A', day: 'Thursday', time: '09:00-10:30', room: 'M201', instructor: 'Dr. Harris', capacity: 40, enrolled: 14 }
    ]
  },
  {
    id: 16,
    code: '24ME2202',
    name: 'Fluid Machinery',
    credits: 3,
    type: 'Core',
    department: 'ME',
    sections: [
      { id: '24ME2202-A', day: 'Friday', time: '10:00-11:30', room: 'M202', instructor: 'Dr. Iqbal', capacity: 35, enrolled: 11 }
    ]
  },
  {
    id: 17,
    code: '24ME2303',
    name: 'Machine Design',
    credits: 3,
    type: 'Core',
    department: 'ME',
    sections: [
      { id: '24ME2303-A', day: 'Wednesday', time: '14:00-15:30', room: 'M203', instructor: 'Dr. Jones', capacity: 30, enrolled: 6 }
    ]
  },

  // Civil Engineering (CE)
  {
    id: 18,
    code: '24CE2101',
    name: 'Structural Analysis',
    credits: 3,
    type: 'Core',
    department: 'CE',
    sections: [
      { id: '24CE2101-A', day: 'Monday', time: '11:00-12:30', room: 'CIV101', instructor: 'Dr. Khan', capacity: 40, enrolled: 13 }
    ]
  },
  {
    id: 19,
    code: '24CE2202',
    name: 'Transportation Engineering',
    credits: 3,
    type: 'Core',
    department: 'CE',
    sections: [
      { id: '24CE2202-A', day: 'Tuesday', time: '09:00-10:30', room: 'CIV102', instructor: 'Dr. Lee', capacity: 35, enrolled: 10 }
    ]
  },
  {
    id: 20,
    code: '24CE2303',
    name: 'Surveying & Geomatics',
    credits: 3,
    type: 'Core',
    department: 'CE',
    sections: [
      { id: '24CE2303-A', day: 'Thursday', time: '13:00-14:30', room: 'CIV103', instructor: 'Dr. Miller', capacity: 30, enrolled: 8 }
    ]
  }
]

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [courses, setCourses] = useState(initialCourses)
  const [registrations, setRegistrations] = useState([])
  const [toasts, setToasts] = useState([])

  // Load data from localStorage on mount
  useEffect(() => {
    const savedCourses = localStorage.getItem('courses')
    const savedRegistrations = localStorage.getItem('registrations')
    const savedUser = localStorage.getItem('user')
    
    if (savedCourses) {
      try {
        const parsedCourses = JSON.parse(savedCourses)
        // Ensure courses have sections array
        const coursesWithSections = parsedCourses.map(course => ({
          ...course,
          sections: course.sections || []
        }))
        setCourses(coursesWithSections)
      } catch (e) {
        console.error('Error loading courses:', e)
        // Keep initial courses if parsing fails
      }
    }
    if (savedRegistrations) {
      try {
        const parsedRegs = JSON.parse(savedRegistrations)
        setRegistrations(Array.isArray(parsedRegs) ? parsedRegs : [])
      } catch (e) {
        console.error('Error loading registrations:', e)
        setRegistrations([])
      }
    }
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser)
        if (parsedUser && parsedUser.id) {
          setUser(parsedUser)
        }
      } catch (e) {
        console.error('Error loading user:', e)
      }
    }
  }, [])

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('courses', JSON.stringify(courses))
  }, [courses])

  useEffect(() => {
    localStorage.setItem('registrations', JSON.stringify(registrations))
  }, [registrations])

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    } else {
      localStorage.removeItem('user')
    }
  }, [user])

  // Toast notification functions
  const showToast = (message, type = 'info') => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, message, type }])
    // Auto remove after 3 seconds
    setTimeout(() => {
      removeToast(id)
    }, 3000)
    return id
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  const login = (userData) => {
    // Ensure user has required fields
    const user = {
      id: userData.id || userData.studentId,
      name: userData.name || userData.fullName,
      role: userData.role || 'Student',
      department: userData.department,
      yearSem: userData.yearSem,
      email: userData.email
    }
    setUser(user)
    // Save immediately to localStorage
    localStorage.setItem('user', JSON.stringify(user))
    return user
  }

  const logout = () => {
    setUser(null)
  }

  // Add course to plan (planned status)
  const addToPlan = (studentId, courseId, sectionId) => {
    const targetCourse = courses.find(c => c.id === courseId)
    const section = targetCourse?.sections.find(s => s.id === sectionId)
    
    if (!targetCourse || !section) {
      showToast('Course or section not found', 'error')
      return { success: false }
    }

    // Prevent students from adding courses outside their department
    if (user && user.role && String(user.role).toLowerCase() !== 'admin') {
      if (targetCourse.department && user.department && targetCourse.department !== user.department) {
        showToast('You cannot add courses outside your department', 'error')
        return { success: false }
      }
    }

    // Check if already planned or registered
    const existing = registrations.find(
      r => r.studentId === studentId && 
           r.courseId === courseId && 
           r.sectionId === sectionId
    )

    if (existing) {
      showToast('Course already in your plan', 'warning')
      return { success: false }
    }

    const newRegistration = {
      id: Date.now(),
      studentId,
      courseId,
      sectionId,
      courseCode: targetCourse.code,
      courseName: targetCourse.name,
      section: section,
      status: 'planned',
      addedAt: new Date().toISOString()
    }

    setRegistrations([...registrations, newRegistration])
    showToast('Added to plan', 'success')
    return { success: true }
  }

  // Register for course
  const registerCourse = (studentId, courseId, sectionId) => {
    // Check for conflicts
    const targetCourse = courses.find(c => c.id === courseId)
    // Prevent students from registering for courses outside their department
    if (user && user.role && String(user.role).toLowerCase() !== 'admin') {
      if (targetCourse && targetCourse.department && user.department && targetCourse.department !== user.department) {
        showToast('You cannot register for courses outside your department', 'error')
        return { success: false, message: 'Department mismatch' }
      }
    }
    const conflict = checkScheduleConflict(studentId, courseId, sectionId)
    if (conflict) {
      showToast(`Conflict detected: ${conflict}`, 'error')
      return { success: false, message: conflict }
    }

    // Check credit limits
    const studentRegs = registrations.filter(
      r => r.studentId === studentId && r.status === 'registered'
    )
    const totalCredits = studentRegs.reduce((sum, reg) => {
      const regCourse = courses.find(c => c.id === reg.courseId)
      return sum + (regCourse?.credits || 0)
    }, 0)

    if (totalCredits + (targetCourse?.credits || 0) > 21) {
      showToast('Maximum credits limit (21) exceeded', 'error')
      return { success: false, message: 'Credit limit exceeded' }
    }

    // Update registration status
    const registration = registrations.find(
      r => r.studentId === studentId && 
           r.courseId === courseId && 
           r.sectionId === sectionId
    )

    if (registration) {
      setRegistrations(registrations.map(r => 
        r.id === registration.id ? { ...r, status: 'registered' } : r
      ))
      
      // Update section enrollment
      const section = targetCourse.sections.find(s => s.id === sectionId)
      if (section && section.enrolled < section.capacity) {
        updateSectionEnrollment(courseId, sectionId, 1)
      }
      
      showToast('Registered successfully', 'success')
      return { success: true }
    } else {
      // Create new registration
        const section = targetCourse.sections.find(s => s.id === sectionId)
      const newRegistration = {
        id: Date.now(),
        studentId,
        courseId,
        sectionId,
          courseCode: targetCourse.code,
          courseName: targetCourse.name,
        section: section,
        status: 'registered',
        addedAt: new Date().toISOString()
      }
      setRegistrations([...registrations, newRegistration])
      updateSectionEnrollment(courseId, sectionId, 1)
      showToast('Registered successfully', 'success')
      return { success: true }
    }
  }

  // Drop course
  const dropCourse = (studentId, registrationId) => {
    const registration = registrations.find(r => r.id === registrationId)
    if (!registration) return { success: false }

    setRegistrations(registrations.filter(r => r.id !== registrationId))
    
    // Update section enrollment if was registered
    if (registration.status === 'registered') {
      updateSectionEnrollment(registration.courseId, registration.sectionId, -1)
    }
    
    showToast('Course dropped', 'success')
    return { success: true }
  }

  // Check schedule conflict
  const checkScheduleConflict = (studentId, newCourseId, newSectionId) => {
    const newCourse = courses.find(c => c.id === newCourseId)
    const newSection = newCourse?.sections.find(s => s.id === newSectionId)
    if (!newSection) return null

    const studentRegs = registrations.filter(
      r => r.studentId === studentId && 
           (r.status === 'registered' || r.status === 'planned')
    )

    for (const reg of studentRegs) {
      if (reg.courseId === newCourseId && reg.sectionId !== newSectionId) {
        return 'Already registered for another section of this course'
      }

      const existingCourse = courses.find(c => c.id === reg.courseId)
      const existingSection = existingCourse?.sections.find(s => s.id === reg.sectionId)
      if (!existingSection) continue

      // Check time overlap
      if (newSection.day === existingSection.day) {
        if (timeOverlaps(newSection.time, existingSection.time)) {
          return `Time conflict with ${existingCourse.code}`
        }
      }
    }

    return null
  }

  const timeOverlaps = (time1, time2) => {
    const [start1, end1] = time1.split('-').map(t => t.trim())
    const [start2, end2] = time2.split('-').map(t => t.trim())
    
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

  // Update section enrollment
  const updateSectionEnrollment = (courseId, sectionId, change) => {
    setCourses(courses.map(course => {
      if (course.id === courseId) {
        return {
          ...course,
          sections: course.sections.map(section => {
            if (section.id === sectionId) {
              return {
                ...section,
                enrolled: Math.max(0, Math.min(section.capacity, section.enrolled + change))
              }
            }
            return section
          })
        }
      }
      return course
    }))
  }

  // Admin functions
  const addCourse = (courseData) => {
    const newCourse = {
      ...courseData,
      id: Date.now()
    }
    setCourses([...courses, newCourse])
    showToast('Course added successfully', 'success')
    return newCourse
  }

  const updateCourse = (courseId, updates) => {
    setCourses(courses.map(course => 
      course.id === courseId ? { ...course, ...updates } : course
    ))
    showToast('Course updated successfully', 'success')
  }

  const deleteCourse = (courseId) => {
    setCourses(courses.filter(course => course.id !== courseId))
    setRegistrations(registrations.filter(reg => reg.courseId !== courseId))
    showToast('Course deleted successfully', 'success')
  }

  const addSection = (courseId, sectionData) => {
    setCourses(courses.map(course => {
      if (course.id === courseId) {
        return {
          ...course,
          sections: [...course.sections, { ...sectionData, id: `${course.code}-${Date.now()}` }]
        }
      }
      return course
    }))
    showToast('Section added successfully', 'success')
  }

  const value = {
    user,
    courses,
    registrations,
    toasts,
    login,
    logout,
    addToPlan,
    registerCourse,
    dropCourse,
    checkScheduleConflict,
    addCourse,
    updateCourse,
    deleteCourse,
    addSection,
    showToast,
    removeToast
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
