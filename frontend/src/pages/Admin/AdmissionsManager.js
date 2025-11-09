import React, { useState, useEffect } from 'react';

const AdmissionsManager = () => {
  // Mock data for demo purposes
  const [courses] = useState([
    { id: '1', name: 'Bachelor of Computer Science' },
    { id: '2', name: 'Bachelor of Business Administration' },
    { id: '3', name: 'Diploma in Information Technology' }
  ]);

  const [admissions, setAdmissions] = useState([
    {
      id: '1',
      courseId: '1',
      intakeYear: 2024,
      deadline: '2024-12-31',
      requirements: 'Mathematics, Physical Science, English',
      seats: 100,
      status: 'open',
      publishedAt: '2024-01-15T10:00:00Z',
      applications: 45
    },
    {
      id: '2',
      courseId: '2',
      intakeYear: 2024,
      deadline: '2024-11-30',
      requirements: 'Mathematics, English',
      seats: 80,
      status: 'open',
      publishedAt: '2024-01-16T10:00:00Z',
      applications: 32
    },
    {
      id: '3',
      courseId: '3',
      intakeYear: 2024,
      deadline: '2024-10-31',
      requirements: 'Mathematics',
      seats: 60,
      status: 'closed',
      publishedAt: '2024-01-17T10:00:00Z',
      applications: 55,
      closedAt: '2024-10-31T23:59:59Z'
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    courseId: '',
    intakeYear: new Date().getFullYear(),
    deadline: '',
    requirements: '',
    seats: 0,
    status: 'open'
  });

  useEffect(() => {
    console.log('Admissions loaded');
  }, []);

  const handlePublishAdmission = (e) => {
    e.preventDefault();
    const newAdmission = {
      id: Date.now().toString(),
      ...formData,
      publishedAt: new Date().toISOString(),
      applications: 0
    };
    setAdmissions([...admissions, newAdmission]);
    console.log('Admission published:', formData);

    setShowForm(false);
    setFormData({
      courseId: '', intakeYear: new Date().getFullYear(), deadline: '', requirements: '', seats: 0, status: 'open'
    });
  };

  const handleCloseAdmission = (id) => {
    const updatedAdmissions = admissions.map(admission =>
      admission.id === id
        ? { ...admission, status: 'closed', closedAt: new Date().toISOString() }
        : admission
    );
    setAdmissions(updatedAdmissions);
    console.log('Admission closed:', id);
  };

  return (
    <div>
      <div className="table-header">
        <h3>Manage Admissions</h3>
        <div className="table-actions">
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            Publish Admission
          </button>
        </div>
      </div>

      <div className="data-table">
        <table>
          <thead>
            <tr>
              <th>Course</th>
              <th>Intake Year</th>
              <th>Deadline</th>
              <th>Applications</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {admissions.map(admission => {
              const course = courses.find(c => c.id === admission.courseId);
              return (
                <tr key={admission.id}>
                  <td>{course?.name}</td>
                  <td>{admission.intakeYear}</td>
                  <td>{admission.deadline}</td>
                  <td>{admission.applications || 0}</td>
                  <td>
                    <span className={`status-badge status-${admission.status}`}>
                      {admission.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      {admission.status === 'open' && (
                        <button 
                          className="action-btn btn-danger"
                          onClick={() => handleCloseAdmission(admission.id)}
                        >
                          Close
                        </button>
                      )}
                      <button className="action-btn edit-btn">View Applications</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdmissionsManager;