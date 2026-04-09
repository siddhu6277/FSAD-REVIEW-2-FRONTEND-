import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Analytics.css';

function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/analytics');
      setAnalytics(response.data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading analytics...</div>;
  if (!analytics) return <div className="loading">No data available</div>;

  return (
    <div className="analytics-page">
      <h2>📈 Platform Analytics</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Students</h3>
          <p className="stat-value">{analytics.totalStudents}</p>
        </div>
        <div className="stat-card">
          <h3>Total Courses</h3>
          <p className="stat-value">{analytics.totalCourses}</p>
        </div>
        <div className="stat-card">
          <h3>Total Enrollments</h3>
          <p className="stat-value">{analytics.totalEnrollments}</p>
        </div>
        <div className="stat-card">
          <h3>Avg Capacity</h3>
          <p className="stat-value">{analytics.avgCapacity}%</p>
        </div>
        <div className="stat-card">
          <h3>Full Courses</h3>
          <p className="stat-value">{analytics.fullCourses}</p>
        </div>
      </div>

      <div className="courses-analytics">
        <h3>Course Enrollment Status</h3>
        <div className="analytics-table-wrapper">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Course ID</th>
                <th>Course Name</th>
                <th>Enrolled</th>
                <th>Utilization</th>
              </tr>
            </thead>
            <tbody>
              {analytics.courseStats.map(course => (
                <tr key={course.id}>
                  <td>{course.id}</td>
                  <td>{course.name}</td>
                  <td>{course.enrolled}/{course.capacity}</td>
                  <td>
                    <div className="util-bar">
                      <div
                        className="util-fill"
                        style={{
                          width: `${course.utilization}%`,
                          backgroundColor: course.utilization >= 100 ? '#e74c3c' : '#667eea'
                        }}
                      ></div>
                    </div>
                    <span>{course.utilization}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
