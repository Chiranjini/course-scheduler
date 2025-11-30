import React, { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import "./MySchedule.css";

const MySchedule = () => {
  const { user, registrations, courses } = useApp();
  const [myCourses, setMyCourses] = useState([]);

  useEffect(() => {
    if (!user || !user.id) {
      setMyCourses([]);
      return;
    }

    // Filter registrations for the current logged-in student
    const myRegistrations = registrations.filter((reg) => {
      const sameStudent =
        String(reg.studentId) === String(user.id); // string compare
      const isRegistered =
        String(reg.status || "").toLowerCase() === "registered";
      return sameStudent && isRegistered;
    });

    // Map registrations to full course objects
    const coursesList = myRegistrations
      .map((reg) => {
        const course = courses.find(
          (c) => String(c.id) === String(reg.courseId)
        );
        return course ? { ...course, registration: reg } : null;
      })
      .filter(Boolean);

    setMyCourses(coursesList);
  }, [user, registrations, courses]);

  if (!user || !user.id) {
    return (
      <div className="my-schedule">
        <div className="page-header">
          <h1>My Schedule</h1>
        </div>
        <div className="empty-schedule">
          <p>Please log in to view your schedule.</p>
        </div>
      </div>
    );
  }

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const timeSlots = [
    "08:00-09:00",
    "09:00-10:00",
    "10:00-11:00",
    "11:00-12:00",
    "12:00-13:00",
    "13:00-14:00",
    "14:00-15:00",
    "15:00-16:00",
    "16:00-17:00",
    "17:00-18:00",
  ];

  // Get course for a specific day and time slot
  const getCourseForSlot = (day, timeSlot) => {
    return myCourses.find((course) => {
      if (!Array.isArray(course.schedule)) return false;
      return course.schedule.some((slot) => {
        if (slot.day !== day) return false;
        const [slotStart, slotEnd] = slot.time.split("-").map((t) => t.trim());
        const [timeStart, timeEnd] = timeSlot.split("-").map((t) => t.trim());
        
        // Check if course time overlaps with time slot
        const timeToMinutes = (time) => {
          const [h, m] = time.split(":").map(Number);
          return h * 60 + m;
        };
        
        const slotStartMin = timeToMinutes(slotStart);
        const slotEndMin = timeToMinutes(slotEnd);
        const timeStartMin = timeToMinutes(timeStart);
        const timeEndMin = timeToMinutes(timeEnd);
        
        // Check if they overlap
        return slotStartMin < timeEndMin && slotEndMin > timeStartMin;
      });
    });
  };

  // Get the schedule slot for a course on a specific day
  const getScheduleSlot = (course, day) => {
    if (!Array.isArray(course.schedule)) return null;
    return course.schedule.find((s) => s.day === day);
  };

  if (!myCourses || myCourses.length === 0) {
    return (
      <div className="my-schedule">
        <div className="page-header">
          <h1>My Schedule</h1>
        </div>
        <div className="empty-schedule">
          <p>You haven't registered for any courses yet.</p>
          <p>Browse courses to start building your schedule!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-schedule">
      <div className="page-header">
        <h1>My Schedule</h1>
        <div className="schedule-stats">
          <span>{myCourses.length} Course(s)</span>
          <span>
            {myCourses.reduce((sum, c) => sum + (c.credits || 0), 0)} Total
            Credits
          </span>
        </div>
      </div>

      <div className="schedule-container">
        <table className="schedule-table">
          <thead>
            <tr>
              <th className="day-header-cell">Day</th>
              {timeSlots.map((timeSlot, index) => (
                <th key={index} className="time-header-cell">
                  {index + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((day) => (
              <tr key={day} className="day-row">
                <td className="day-cell">
                  {day.substring(0, 3)}
                </td>
                {timeSlots.map((timeSlot, index) => {
                  const course = getCourseForSlot(day, timeSlot);
                  if (course) {
                    const slot = getScheduleSlot(course, day);
                    // Format: "COURSE_CODE - S-SECTION - RoomNo-ROOM"
                    // Generate section from course ID for consistency
                    const sectionNum = String(course.id).slice(-3) || '001';
                    const section = `S-${sectionNum}`;
                    const roomNo = slot?.room ? `RoomNo-${slot.room}` : '';
                    const displayText = `${course.code} - ${section}${roomNo ? ` - ${roomNo}` : ''}`;
                    
                    return (
                      <td key={index} className="schedule-cell">
                        <div
                          className="course-cell"
                          style={{
                            backgroundColor: getCourseColor(course.id),
                          }}
                          title={`${course.name} - ${slot?.time || ''}`}
                        >
                          <div className="cell-text">{displayText}</div>
                        </div>
                      </td>
                    );
                  }
                  return (
                    <td key={index} className="schedule-cell empty-cell">
                      -
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="schedule-legend">
        <h3>Registered Courses</h3>
        <div className="courses-list">
          {myCourses.map((course) => (
            <div key={course.id} className="legend-item">
              <div
                className="legend-color"
                style={{ backgroundColor: getCourseColor(course.id) }}
              ></div>
              <div className="legend-info">
                <strong>{course.code}</strong> - {course.name}
                <span className="legend-credits">
                  {course.credits} credits
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const getCourseColor = (courseId) => {
  const colors = [
    "#2d5016",
    "#3d6b1f",
    "#4a7c2a",
    "#5a8f35",
    "#6ba045",
    "#7ab34f",
    "#8ac45a",
    "#9bd366",
  ];
  const index = Math.abs(Number(courseId)) % colors.length || 0;
  return colors[index];
};

export default MySchedule;
