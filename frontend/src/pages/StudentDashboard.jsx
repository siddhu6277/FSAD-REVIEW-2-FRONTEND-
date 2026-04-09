import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CourseCard from '../components/CourseCard';
import './StudentDashboard.css';

function StudentDashboard({ user }) {
  const [courses, setCourses] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('browse');
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [waitlist, setWaitlist] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [coursesRes, regsRes, favRes, waitRes] = await Promise.all([
        axios.get('http://localhost:3001/api/courses'),
        axios.get(`http://localhost:3001/api/registrations/${user.id}`),
        axios.get(`http://localhost:3001/api/favorites/${user.id}`).catch(() => ({ data: [] })),
        axios.get(`http://localhost:3001/api/waitlist/student/${user.id}`).catch(() => ({ data: [] }))
      ]);
      setCourses(coursesRes.data);
      setRegistrations(regsRes.data);
      setFavorites(favRes.data);
      setWaitlist(waitRes.data);
    } catch (err) {
      setError('Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (courseId) => {
    try {
      await axios.post('http://localhost:3001/api/registrations', {
        studentId: user.id,
        courseId
      });
      loadData();
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  const handleDrop = async (registrationId) => {
    if (!window.confirm('Drop this course?')) return;
    
    try {
      await axios.delete(`http://localhost:3001/api/registrations/${registrationId}`);
      loadData();
    } catch (err) {
      setError('Failed to drop course');
    }
  };

  const handleAddFavorite = async (courseId) => {
    try {
      await axios.post('http://localhost:3001/api/favorites', { studentId: user.id, courseId });
      loadData();
    } catch (err) {
      // Already added
    }
  };

  const handleRemoveFavorite = async (courseId) => {
    try {
      await axios.delete(`http://localhost:3001/api/favorites/${user.id}/${courseId}`);
      loadData();
    } catch (err) {
      setError('Failed to remove favorite');
    }
  };

  const handleJoinWaitlist = async (courseId) => {
    try {
      await axios.post('http://localhost:3001/api/waitlist', { studentId: user.id, courseId });
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to join waitlist');
    }
  };

  const registeredIds = registrations.map(r => r.courseId);
  const registeredCourses = courses.filter(c => registeredIds.includes(c.id));
  const availableCourses = courses.filter(c => !registeredIds.includes(c.id));

  const filteredAvailable = availableCourses.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.instructor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="loading">Loading courses...</div>;
  }

  return (
    <div className="student-dashboard">
      <div className="dashboard-tabs">
        <button
          className={`tab ${activeTab === 'browse' ? 'active' : ''}`}
          onClick={() => setActiveTab('browse')}
        >
          🔍 Browse Courses ({availableCourses.length})
        </button>
        <button
          className={`tab ${activeTab === 'registered' ? 'active' : ''}`}
          onClick={() => setActiveTab('registered')}
        >
          📅 My Courses ({registeredCourses.length})
        </button>
        <button
          className={`tab ${activeTab === 'favorites' ? 'active' : ''}`}
          onClick={() => setActiveTab('favorites')}
        >
          ⭐ Favorites
        </button>
        <button
          className={`tab ${activeTab === 'waitlist' ? 'active' : ''}`}
          onClick={() => setActiveTab('waitlist')}
        >
          📋 Waitlist
        </button>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {activeTab === 'browse' && (
        <div className="browse-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search courses by name or instructor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="courses-grid">
            {filteredAvailable.length === 0 ? (
              <div className="no-courses">
                <p>No courses available</p>
              </div>
            ) : (
              filteredAvailable.map(course => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onRegister={() => handleRegister(course.id)}
                  registered={false}
                />
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'registered' && (
        <div className="registered-section">
          {registeredCourses.length === 0 ? (
            <div className="no-courses">
              <p>No courses registered yet</p>
            </div>
          ) : (
            <>
              <div className="schedule-grid">
                {registeredCourses.map(course => {
                  const reg = registrations.find(r => r.courseId === course.id);
                  return (
                    <div key={course.id} className="registered-course">
                      <div className="course-header">
                        <h3>{course.name}</h3>
                        <span className="course-id">{course.id}</span>
                      </div>
                      <p className="course-instructor">{course.instructor}</p>
                      <p className="course-time">
                        {course.days.join(', ')} • {course.startTime} - {course.endTime}
                      </p>
                      <p className="course-location">📍 {course.location}</p>
                      <p className="course-credits">{course.credits} Credits</p>
                      <button
                        onClick={() => handleDrop(reg.id)}
                        className="drop-btn"
                      >
                        Drop Course
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === 'favorites' && (
        <div className="favorites-section">
          <div className="section-header">
            <h3>⭐ Favorite Courses</h3>
          </div>
          {favorites.length === 0 ? (
            <div className="no-courses">
              <p>No favorites yet. Add courses to your favorites!</p>
            </div>
          ) : (
            <div className="courses-grid">
              {favorites.map(fav => {
                const course = courses.find(c => c.id === fav.courseId);
                return course ? (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onRegister={() => handleRegister(course.id)}
                    registered={registeredIds.includes(course.id)}
                  />
                ) : null;
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'waitlist' && (
        <div className="waitlist-section">
          <div className="section-header">
            <h3>📋 Waitlist</h3>
          </div>
          {waitlist.length === 0 ? (
            <div className="no-courses">
              <p>You're not on any waitlists</p>
            </div>
          ) : (
            <div className="waitlist-grid">
              {waitlist.map(w => {
                const course = courses.find(c => c.id === w.courseId);
                return course ? (
                  <div key={w.id} className="waitlist-item">
                    <div>
                      <h4>{course.name}</h4>
                      <p>Position: <strong>#{w.position}</strong></p>
                    </div>
                  </div>
                ) : null;
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default StudentDashboard;
