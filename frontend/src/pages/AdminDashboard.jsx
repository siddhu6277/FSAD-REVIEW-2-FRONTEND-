import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CourseForm from '../components/CourseForm';
import Analytics from './Analytics';
import './AdminDashboard.css';

function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeView, setActiveView] = useState('courses');

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3001/api/courses');
      setCourses(response.data);
    } catch (err) {
      setError('Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCourse = async (data) => {
    try {
      await axios.post('http://localhost:3001/api/courses', data);
      loadCourses();
      setShowForm(false);
      setError('');
    } catch (err) {
      setError('Failed to add course');
    }
  };

  const handleUpdateCourse = async (data) => {
    try {
      await axios.put(`http://localhost:3001/api/courses/${editingCourse.id}`, data);
      loadCourses();
      setEditingCourse(null);
      setShowForm(false);
      setError('');
    } catch (err) {
      setError('Failed to update course');
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (!window.confirm('Delete this course?')) return;

    try {
      await axios.delete(`http://localhost:3001/api/courses/${courseId}`);
      loadCourses();
      setError('');
    } catch (err) {
      setError('Failed to delete course');
    }
  };

  const openEditForm = (course) => {
    setEditingCourse(course);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingCourse(null);
  };

  const filteredCourses = courses.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="loading">Loading courses...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="view-tabs">
        <button
          className={`view-tab ${activeView === 'courses' ? 'active' : ''}`}
          onClick={() => setActiveView('courses')}
        >
          📚 Courses
        </button>
        <button
          className={`view-tab ${activeView === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveView('analytics')}
        >
          📈 Analytics
        </button>
      </div>

      {activeView === 'courses' && (
        <>
      <div className="admin-header">
        <h2>📚 Course Management</h2>
        <button onClick={() => setShowForm(true)} className="add-btn">
          ➕ Add Course
        </button>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingCourse ? 'Edit Course' : 'Add New Course'}</h3>
              <button onClick={closeForm} className="close-modal">✕</button>
            </div>
            <CourseForm
              course={editingCourse}
              onSubmit={editingCourse ? handleUpdateCourse : handleAddCourse}
              onCancel={closeForm}
            />
          </div>
        </div>
      )}

      <div className="courses-management">
        <div className="management-header">
          <h3>Total Courses: {courses.length}</h3>
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {courses.length === 0 ? (
          <div className="no-courses">
            <p>No courses yet. Add one to get started!</p>
          </div>
        ) : (
          <div className="courses-table-wrapper">
            <table className="courses-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Course Name</th>
                  <th>Instructor</th>
                  <th>Schedule</th>
                  <th>Enrolled</th>
                  <th>Credits</th>
                  <th>Location</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCourses.map(course => (
                  <tr key={course.id}>
                    <td className="course-id-cell">{course.id}</td>
                    <td>
                      <div>
                        <strong>{course.name}</strong>
                        <p className="course-desc">{course.description}</p>
                      </div>
                    </td>
                    <td>{course.instructor}</td>
                    <td>
                      <div className="schedule-cell">
                        {course.days.join(', ')}
                        <br/>
                        {course.startTime} - {course.endTime}
                      </div>
                    </td>
                    <td>
                      <div className="enrollment-cell">
                        <span>{course.enrolled} / {course.capacity}</span>
                        <div className="progress-bar">
                          <div
                            className="progress-fill"
                            style={{
                              width: `${(course.enrolled / course.capacity) * 100}%`,
                              backgroundColor: course.enrolled >= course.capacity ? '#e74c3c' : '#667eea'
                            }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td>{course.credits}</td>
                    <td>{course.location}</td>
                    <td className="actions-cell">
                      <button
                        onClick={() => openEditForm(course)}
                        className="btn-edit"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCourse(course.id)}
                        className="btn-delete"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
        </>
      )}

      {activeView === 'analytics' && <Analytics />}
    </div>
  );
}

export default AdminDashboard;
