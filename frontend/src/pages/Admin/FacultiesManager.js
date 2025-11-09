import React, { useState, useEffect } from 'react';

const FacultiesManager = () => {
  // Mock data for demo purposes
  const [institutions] = useState([
    { id: '1', name: 'University of Johannesburg' },
    { id: '2', name: 'Cape Peninsula University of Technology' },
    { id: '3', name: 'Durban University of Technology' }
  ]);

  const [faculties, setFaculties] = useState([
    {
      id: '1',
      name: 'Faculty of Engineering',
      institutionId: '1',
      description: 'Engineering and Technology programs',
      createdAt: '2024-01-15T10:00:00Z'
    },
    {
      id: '2',
      name: 'Faculty of Business',
      institutionId: '1',
      description: 'Business and Management programs',
      createdAt: '2024-01-16T10:00:00Z'
    },
    {
      id: '3',
      name: 'Faculty of Applied Sciences',
      institutionId: '2',
      description: 'Science and Technology programs',
      createdAt: '2024-01-17T10:00:00Z'
    }
  ]);

  const [courses, setCourses] = useState([
    {
      id: '1',
      name: 'Bachelor of Computer Science',
      facultyId: '1',
      duration: '4 years',
      requirements: 'Mathematics, Physical Science',
      description: 'Comprehensive computer science degree',
      createdAt: '2024-01-15T10:00:00Z'
    },
    {
      id: '2',
      name: 'Bachelor of Business Administration',
      facultyId: '2',
      duration: '3 years',
      requirements: 'Mathematics, English',
      description: 'Business management and administration',
      createdAt: '2024-01-16T10:00:00Z'
    },
    {
      id: '3',
      name: 'Diploma in Information Technology',
      facultyId: '3',
      duration: '3 years',
      requirements: 'Mathematics',
      description: 'IT diploma program',
      createdAt: '2024-01-17T10:00:00Z'
    }
  ]);

  const [showFacultyForm, setShowFacultyForm] = useState(false);
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState(null);
  const [editingCourse, setEditingCourse] = useState(null);
  const [facultyForm, setFacultyForm] = useState({
    name: '',
    institutionId: '',
    description: ''
  });
  const [courseForm, setCourseForm] = useState({
    name: '',
    facultyId: '',
    duration: '',
    requirements: '',
    description: ''
  });

  useEffect(() => {
    console.log('Faculties and courses loaded');
  }, []);

  const handleFacultySubmit = (e) => {
    e.preventDefault();
    if (editingFaculty) {
      const updatedFaculties = faculties.map(fac =>
        fac.id === editingFaculty.id
          ? { ...fac, ...facultyForm, updatedAt: new Date().toISOString() }
          : fac
      );
      setFaculties(updatedFaculties);
      console.log('Faculty updated:', facultyForm);
    } else {
      const newFaculty = {
        id: Date.now().toString(),
        ...facultyForm,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setFaculties([...faculties, newFaculty]);
      console.log('Faculty added:', facultyForm);
    }

    setShowFacultyForm(false);
    setEditingFaculty(null);
    setFacultyForm({ name: '', institutionId: '', description: '' });
  };

  const handleCourseSubmit = (e) => {
    e.preventDefault();
    if (editingCourse) {
      const updatedCourses = courses.map(course =>
        course.id === editingCourse.id
          ? { ...course, ...courseForm, updatedAt: new Date().toISOString() }
          : course
      );
      setCourses(updatedCourses);
      console.log('Course updated:', courseForm);
    } else {
      const newCourse = {
        id: Date.now().toString(),
        ...courseForm,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setCourses([...courses, newCourse]);
      console.log('Course added:', courseForm);
    }

    setShowCourseForm(false);
    setEditingCourse(null);
    setCourseForm({ name: '', facultyId: '', duration: '', requirements: '', description: '' });
  };

  const handleFacultyEdit = (faculty) => {
    setEditingFaculty(faculty);
    setFacultyForm(faculty);
    setShowFacultyForm(true);
  };

  const handleFacultyDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this faculty?')) {
      const updatedFaculties = faculties.filter(fac => fac.id !== id);
      setFaculties(updatedFaculties);
      console.log('Faculty deleted:', id);
    }
  };

  const handleCourseEdit = (course) => {
    setEditingCourse(course);
    setCourseForm(course);
    setShowCourseForm(true);
  };

  const handleCourseDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      const updatedCourses = courses.filter(course => course.id !== id);
      setCourses(updatedCourses);
      console.log('Course deleted:', id);
    }
  };

  return (
    <div>
      <div className="table-header">
        <h3>Manage Faculties & Courses</h3>
        <div className="table-actions">
          <button className="btn btn-primary" onClick={() => setShowFacultyForm(true)}>
            Add Faculty
          </button>
          <button className="btn btn-primary" onClick={() => setShowCourseForm(true)}>
            Add Course
          </button>
        </div>
      </div>

      {/* Faculty and Course forms would go here */}
      
      <div className="data-table">
        <h4>Faculties</h4>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Institution</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {faculties.map(faculty => (
              <tr key={faculty.id}>
                <td>{faculty.name}</td>
                <td>{institutions.find(inst => inst.id === faculty.institutionId)?.name}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="action-btn edit-btn"
                      onClick={() => handleFacultyEdit(faculty)}
                    >
                      Edit
                    </button>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => handleFacultyDelete(faculty.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="data-table" style={{ marginTop: '2rem' }}>
        <h4>Courses</h4>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Faculty</th>
              <th>Duration</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(course => (
              <tr key={course.id}>
                <td>{course.name}</td>
                <td>{faculties.find(fac => fac.id === course.facultyId)?.name}</td>
                <td>{course.duration}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="action-btn edit-btn"
                      onClick={() => handleCourseEdit(course)}
                    >
                      Edit
                    </button>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => handleCourseDelete(course.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FacultiesManager;