import React from 'react';
import './CourseCard.css';

function CourseCard({ course, onRegister, registered }) {
  const isFull = course.enrolled >= course.capacity;
  const percentFull = (course.enrolled / course.capacity) * 100;

  return (
    <div className={`course-card ${isFull ? 'full' : ''}`}>
      <div className="card-header">
        <span className="course-badge">{course.id}</span>
        <span className="credit-badge">{course.credits} Credits</span>
      </div>

      <h3 className="course-title">{course.name}</h3>
      <p className="course-description">{course.description}</p>

      <div className="course-details">
        <div className="detail-item">
          <span className="detail-label">👨‍🏫 Instructor</span>
          <span className="detail-value">{course.instructor}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">📅 Schedule</span>
          <span className="detail-value">
            {course.days.join(', ')} • {course.startTime}-{course.endTime}
          </span>
        </div>
        <div className="detail-item">
          <span className="detail-label">📍 Location</span>
          <span className="detail-value">{course.location}</span>
        </div>
      </div>

      <div className="enrollment-info">
        <div className="enrollment-text">
          <span>Enrollment:</span>
          <strong>{course.enrolled}/{course.capacity}</strong>
        </div>
        <div className="capacity-bar">
          <div className="capacity-fill" style={{ width: `${percentFull}%` }}></div>
        </div>
        {isFull && <span className="full-badge">FULL</span>}
      </div>

      <button
        onClick={onRegister}
        disabled={isFull || registered}
        className={`register-btn ${isFull ? 'full' : ''} ${registered ? 'registered' : ''}`}
      >
        {isFull ? '✕ Full' : registered ? '✓ Registered' : '✓ Register'}
      </button>
    </div>
  );
}

export default CourseCard;
