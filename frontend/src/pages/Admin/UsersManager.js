import React, { useState, useEffect } from 'react';

const UsersManager = () => {
  // Mock data for demo purposes
  const [users, setUsers] = useState([
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      role: 'student',
      phone: '+27 11 123 4567',
      createdAt: '2024-01-10T10:00:00Z',
      emailVerified: true
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane.smith@techcorp.com',
      role: 'company',
      phone: '+27 21 987 6543',
      createdAt: '2024-01-12T10:00:00Z',
      emailVerified: true
    },
    {
      id: '3',
      name: 'Dr. Alice Johnson',
      email: 'alice.johnson@uj.ac.za',
      role: 'institute',
      phone: '+27 11 559 1234',
      createdAt: '2024-01-15T10:00:00Z',
      emailVerified: false
    },
    {
      id: '4',
      name: 'Admin User',
      email: 'admin@career-guidance.com',
      role: 'admin',
      phone: '+27 11 000 0000',
      createdAt: '2024-01-01T10:00:00Z',
      emailVerified: true
    }
  ]);

  useEffect(() => {
    console.log('Users loaded');
  }, []);

  return (
    <div>
      <div className="table-header">
        <h3>Manage Users</h3>
      </div>

      <div className="data-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Phone</th>
              <th>Registered</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.phone}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  <span className={`status-badge status-${user.emailVerified ? 'active' : 'pending'}`}>
                    {user.emailVerified ? 'Verified' : 'Pending'}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn edit-btn">View</button>
                    <button className="action-btn btn-danger">Delete</button>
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

export default UsersManager;