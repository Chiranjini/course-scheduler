import React, { useEffect } from 'react'
import { useApp } from '../../context/AppContext'
import './ConflictResolution.css'

const ConflictResolution = () => {
  const { conflicts, detectAllConflicts, resolveConflict, registrations } = useApp()

  useEffect(() => {
    detectAllConflicts()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [registrations])

  const handleResolve = (conflictId, courseToKeep) => {
    if (window.confirm('Are you sure you want to remove the conflicting course?')) {
      resolveConflict(conflictId, 'remove', courseToKeep)
    }
  }

  return (
    <div className="conflict-resolution">
      <div className="page-header">
        <h1>Schedule Conflict Resolution</h1>
        <button onClick={detectAllConflicts} className="btn-refresh">
          Refresh Conflicts
        </button>
      </div>

      {conflicts.length === 0 ? (
        <div className="empty-state">
          <div className="success-icon">✓</div>
          <h2>No Conflicts Found</h2>
          <p>All student schedules are conflict-free!</p>
        </div>
      ) : (
        <div className="conflicts-list">
          <div className="conflict-alert">
            <strong>{conflicts.length}</strong> schedule conflict(s) detected
          </div>
          {conflicts.map(conflict => (
            <div key={conflict.id} className="conflict-card">
              <div className="conflict-header">
                <h3>Schedule Conflict Detected</h3>
                <span className="conflict-badge">Conflict</span>
              </div>
              <div className="conflict-details">
                <div className="conflict-info">
                  <p><strong>Student ID:</strong> {conflict.studentId}</p>
                  <p><strong>Day:</strong> {conflict.day}</p>
                  <p><strong>Time:</strong> {conflict.time}</p>
                </div>
                <div className="conflicting-courses">
                  <div className="course-conflict">
                    <h4>Course 1</h4>
                    <p className="course-code">{conflict.course1Code}</p>
                  </div>
                  <div className="conflict-vs">VS</div>
                  <div className="course-conflict">
                    <h4>Course 2</h4>
                    <p className="course-code">{conflict.course2Code}</p>
                  </div>
                </div>
              </div>
              <div className="conflict-actions">
                <p className="action-label">Resolve by removing:</p>
                <div className="resolve-buttons">
                  <button
                    onClick={() => handleResolve(conflict.id, conflict.course1Id)}
                    className="btn-resolve"
                  >
                    Remove {conflict.course1Code}
                  </button>
                  <button
                    onClick={() => handleResolve(conflict.id, conflict.course2Id)}
                    className="btn-resolve"
                  >
                    Remove {conflict.course2Code}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ConflictResolution

