import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Grades.css';

function Grades({ user }) {
  const [grades, setGrades] = useState([]);
  const [gpa, setGpa] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGrades();
  }, []);

  const loadGrades = async () => {
    try {
      const response = await axios.get(`http://localhost:3001/api/grades/${user.id}`);
      setGrades(response.data.grades);
      setGpa(response.data.gpa);
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading grades...</div>;

  const gradeDistribution = {
    'A': grades.filter(g => g.grade === 'A').length,
    'B': grades.filter(g => g.grade === 'B').length,
    'C': grades.filter(g => g.grade === 'C').length,
    'D': grades.filter(g => g.grade === 'D').length,
    'F': grades.filter(g => g.grade === 'F').length
  };

  return (
    <div className="grades-page">
      <div className="grades-header">
        <h2>📊 Academic Record</h2>
        <div className="gpa-card">
          <p>Cumulative GPA</p>
          <h3>{gpa}</h3>
        </div>
      </div>

      {grades.length === 0 ? (
        <div className="no-data">No grades available yet</div>
      ) : (
        <>
          <div className="grades-grid">
            <div className="grade-stats">
              <h3>Grade Distribution</h3>
              {Object.entries(gradeDistribution).map(([grade, count]) => (
                <div key={grade} className="stat-item">
                  <span>{grade}:</span>
                  <div className="stat-bar">
                    <div className="stat-fill" style={{ width: `${(count / grades.length) * 100}%` }}></div>
                  </div>
                  <span>{count}</span>
                </div>
              ))}
            </div>

            <table className="grades-table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Instructor</th>
                  <th>Grade</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {grades.map((grade, idx) => (
                  <tr key={idx}>
                    <td>{grade.courseId}</td>
                    <td>{grade.instructor}</td>
                    <td className={`grade-${grade.grade}`}>{grade.grade}</td>
                    <td>{new Date(grade.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

export default Grades;
