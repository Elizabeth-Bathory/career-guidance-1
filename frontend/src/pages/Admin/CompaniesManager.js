import React, { useState, useEffect } from 'react';

const CompaniesManager = () => {
  // Mock data for demo purposes
  const [companies, setCompanies] = useState([
    {
      id: '1',
      companyName: 'TechCorp Solutions',
      email: 'hr@techcorp.com',
      phone: '+27 11 123 4567',
      createdAt: '2024-01-10T10:00:00Z',
      status: 'approved'
    },
    {
      id: '2',
      companyName: 'Innovate Ltd',
      email: 'recruitment@innovate.co.za',
      phone: '+27 21 987 6543',
      createdAt: '2024-01-12T10:00:00Z',
      status: 'pending'
    },
    {
      id: '3',
      companyName: 'Global Enterprises',
      email: 'jobs@globalent.com',
      phone: '+27 31 555 1234',
      createdAt: '2024-01-15T10:00:00Z',
      status: 'suspended'
    }
  ]);

  useEffect(() => {
    console.log('Companies loaded');
  }, []);

  const handleApprove = (companyId) => {
    const updatedCompanies = companies.map(company =>
      company.id === companyId
        ? { ...company, status: 'approved', approvedAt: new Date().toISOString() }
        : company
    );
    setCompanies(updatedCompanies);
    console.log('Company approved:', companyId);
  };

  const handleSuspend = (companyId) => {
    const updatedCompanies = companies.map(company =>
      company.id === companyId
        ? { ...company, status: 'suspended' }
        : company
    );
    setCompanies(updatedCompanies);
    console.log('Company suspended:', companyId);
  };

  return (
    <div>
      <div className="table-header">
        <h3>Manage Companies</h3>
      </div>

      <div className="data-table">
        <table>
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Contact Email</th>
              <th>Phone</th>
              <th>Registration Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {companies.map(company => (
              <tr key={company.id}>
                <td>{company.companyName}</td>
                <td>{company.email}</td>
                <td>{company.phone}</td>
                <td>{new Date(company.createdAt).toLocaleDateString()}</td>
                <td>
                  <span className={`status-badge status-${company.status || 'pending'}`}>
                    {company.status || 'pending'}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    {company.status !== 'approved' && (
                      <button 
                        className="action-btn approve-btn"
                        onClick={() => handleApprove(company.id)}
                      >
                        Approve
                      </button>
                    )}
                    {company.status !== 'suspended' && (
                      <button 
                        className="action-btn btn-danger"
                        onClick={() => handleSuspend(company.id)}
                      >
                        Suspend
                      </button>
                    )}
                    <button className="action-btn edit-btn">View</button>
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

export default CompaniesManager;