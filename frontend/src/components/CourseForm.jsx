import React, { useState } from 'react';
import './CourseForm.css';

function CourseForm({ course, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(course ? {
    name: course.name,
    description: course.description,
    instructor: course.instructor,
    credits: course.credits,
    days: course.days,
    startTime: course.startTime,
    endTime: course.endTime,
    location: course.location,
    capacity: course.capacity,
    semester: course.semester
  } : {
    name: '',
    description: '',
    instructor: '',
    credits: 3,
    days: [],
    startTime: '09:00',
    endTime: '10:00',
    location: '',
    capacity: 30,
    semester: 'Spring 2026'
  });

  const [errors, setErrors] = useState({});

  const daysOptions = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDayChange = (day) => {
    setFormData(prev => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter(d => d !== day)
        : [...prev.days, day]
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Course name required';
    if (!formData.description.trim()) newErrors.description = 'Description required';
    if (!formData.instructor.trim()) newErrors.instructor = 'Instructor required';
    if (formData.days.length === 0) newErrors.days = 'Select at least one day';
    if (!formData.location.trim()) newErrors.location = 'Location required';
    if (!formData.capacity || formData.capacity <= 0) newErrors.capacity = 'Valid capacity required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="course-form">
      <div className="form-section">
        <div className="form-group">
          <label>Course Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Introduction to Computer Science"
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Course description"
            rows="3"
          ></textarea>
          {errors.description && <span className="error">{errors.description}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Instructor *</label>
            <input
              type="text"
              name="instructor"
              value={formData.instructor}
              onChange={handleChange}
              placeholder="Instructor name"
            />
            {errors.instructor && <span className="error">{errors.instructor}</span>}
          </div>

          <div className="form-group">
            <label>Credits</label>
            <input
              type="number"
              name="credits"
              value={formData.credits}
              onChange={handleChange}
              min="1"
              max="5"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Location *</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., Science Building 101"
          />
          {errors.location && <span className="error">{errors.location}</span>}
        </div>

        <div className="form-group">
          <label>Days of Week *</label>
          <div className="days-selector">
            {daysOptions.map(day => (
              <label key={day} className="day-checkbox">
                <input
                  type="checkbox"
                  checked={formData.days.includes(day)}
                  onChange={() => handleDayChange(day)}
                />
                <span>{day.substring(0, 3)}</span>
              </label>
            ))}
          </div>
          {errors.days && <span className="error">{errors.days}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Start Time</label>
            <input
              type="time"
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>End Time</label>
            <input
              type="time"
              name="endTime"
              value={formData.endTime}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Capacity</label>
            <input
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              min="1"
            />
            {errors.capacity && <span className="error">{errors.capacity}</span>}
          </div>

          <div className="form-group">
            <label>Semester</label>
            <select name="semester" value={formData.semester} onChange={handleChange}>
              <option value="Spring 2026">Spring 2026</option>
              <option value="Fall 2026">Fall 2026</option>
              <option value="Summer 2026">Summer 2026</option>
            </select>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-save">
          {course ? '💾 Update' : '➕ Add'} Course
        </button>
        <button type="button" onClick={onCancel} className="btn-cancel">
          Cancel
        </button>
      </div>
    </form>
  );
}

export default CourseForm;
