import React, { useState, useEffect } from 'react';

const InstitutionsManager = () => {
  // Mock data for demo purposes
  const [institutions, setInstitutions] = useState([
    {
      id: '1',
      name: 'University of Johannesburg',
      type: 'university',
      location: 'Johannesburg, South Africa',
      contactEmail: 'info@uj.ac.za',
      contactPhone: '+27 11 559 4555',
      website: 'https://www.uj.ac.za',
      description: 'A comprehensive university offering a wide range of undergraduate and postgraduate programs.',
      status: 'active',
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z'
    },
    {
      id: '2',
      name: 'Cape Peninsula University of Technology',
      type: 'university',
      location: 'Cape Town, South Africa',
      contactEmail: 'info@cput.ac.za',
      contactPhone: '+27 21 959 6911',
      website: 'https://www.cput.ac.za',
      description: 'A university of technology providing industry-focused education and research.',
      status: 'active',
      createdAt: '2024-01-16T10:00:00Z',
      updatedAt: '2024-01-16T10:00:00Z'
    },
    {
      id: '3',
      name: 'Durban University of Technology',
      type: 'university',
      location: 'Durban, South Africa',
      contactEmail: 'info@dut.ac.za',
      contactPhone: '+27 31 373 2000',
      website: 'https://www.dut.ac.za',
      description: 'A leading university of technology in KwaZulu-Natal.',
      status: 'active',
      createdAt: '2024-01-17T10:00:00Z',
      updatedAt: '2024-01-17T10:00:00Z'
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingInstitution, setEditingInstitution] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'university',
    location: '',
    contactEmail: '',
    contactPhone: '',
    website: '',
    description: ''
  });

  useEffect(() => {
    // Mock loading - in real app this would load from Firebase
    console.log('Institutions loaded:', institutions.length);
  }, []);

  const loadInstitutions = () => {
    // Mock function - in real app this would fetch from Firebase
    console.log('Reloading institutions...');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingInstitution) {
      // Update existing institution
      const updatedInstitutions = institutions.map(inst =>
        inst.id === editingInstitution.id
          ? { ...inst, ...formData, updatedAt: new Date().toISOString() }
          : inst
      );
      setInstitutions(updatedInstitutions);
      console.log('Institution updated:', formData);
    } else {
      // Add new institution
      const newInstitution = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'active'
      };
      setInstitutions([...institutions, newInstitution]);
      console.log('Institution added:', formData);
    }

    setShowForm(false);
    setEditingInstitution(null);
    setFormData({
      name: '', type: 'university', location: '', contactEmail: '', contactPhone: '', website: '', description: ''
    });
  };

  const handleEdit = (institution) => {
    setEditingInstitution(institution);
    setFormData(institution);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this institution?')) {
      const updatedInstitutions = institutions.filter(inst => inst.id !== id);
      setInstitutions(updatedInstitutions);
      console.log('Institution deleted:', id);
    }
  };

  return (
    <div>
      <div className="table-header">
        <h3>Manage Institutions</h3>
        <div className="table-actions">
          <button 
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            Add Institution
          </button>
        </div>
      </div>

      {showForm && (
        <div className="admin-form">
          <h4>{editingInstitution ? 'Edit Institution' : 'Add New Institution'}</h4>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Institution Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                required
              >
                <option value="university">University</option>
                <option value="college">College</option>
                <option value="institute">Institute</option>
                <option value="polytechnic">Polytechnic</option>
              </select>
            </div>

            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Contact Email</label>
              <input
                type="email"
                value={formData.contactEmail}
                onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Contact Phone</label>
              <input
                type="tel"
                value={formData.contactPhone}
                onChange={(e) => setFormData({...formData, contactPhone: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Website</label>
              <input
                type="url"
                value={formData.website}
                onChange={(e) => setFormData({...formData, website: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows="4"
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingInstitution ? 'Update Institution' : 'Add Institution'}
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setEditingInstitution(null);
                  setFormData({
                    name: '', type: 'university', location: '', contactEmail: '', contactPhone: '', website: '', description: ''
                  });
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="data-table">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Location</th>
                <th>Contact</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {institutions.map((institution) => (
                <tr key={institution.id}>
                  <td>{institution.name}</td>
                  <td>{institution.type}</td>
                  <td>{institution.location}</td>
                  <td>
                    <div>{institution.contactEmail}</div>
                    <div>{institution.contactPhone}</div>
                  </td>
                  <td>
                    <span className={`status-badge status-${institution.status || 'active'}`}>
                      {institution.status || 'active'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="action-btn edit-btn"
                        onClick={() => handleEdit(institution)}
                      >
                        Edit
                      </button>
                      <button 
                        className="action-btn delete-btn"
                        onClick={() => handleDelete(institution.id)}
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
    </div>
  );
};

export default InstitutionsManager;