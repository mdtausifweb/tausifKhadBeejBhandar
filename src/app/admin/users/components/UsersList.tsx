'use client';

import React, { useState } from 'react';
import '../../admin.css';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'Admin' | 'Staff' | 'Customer';
  status: 'Active' | 'Inactive';
  joinDate: string;
}

export const UsersList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');

  const users: User[] = [
    {
      id: 'U001',
      name: 'Admin User',
      email: 'admin@khad.com',
      phone: '+92300123456',
      role: 'Admin',
      status: 'Active',
      joinDate: '2025-01-15',
    },
    {
      id: 'U002',
      name: 'Ahmed Khan',
      email: 'ahmed@example.com',
      phone: '+92301234567',
      role: 'Customer',
      status: 'Active',
      joinDate: '2025-06-20',
    },
    {
      id: 'U003',
      name: 'Fatima Ali',
      email: 'fatima@example.com',
      phone: '+92302345678',
      role: 'Customer',
      status: 'Active',
      joinDate: '2025-07-10',
    },
    {
      id: 'U004',
      name: 'Staff Member',
      email: 'staff@khad.com',
      phone: '+92303456789',
      role: 'Staff',
      status: 'Active',
      joinDate: '2025-03-05',
    },
  ];

  const roles = ['Admin', 'Staff', 'Customer'];

  const filteredUsers = users.filter(
    (user) =>
      (filterRole === 'all' || user.role === filterRole) &&
      (user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getRoleClass = (role: string) => {
    return `role-${role.toLowerCase()}`;
  };

  const handleRoleChange = (userId: string, newRole: string) => {
    console.log(`Update user ${userId} role to ${newRole}`);
    // TODO: API call
  };

  const handleSendNotification = (userId: string) => {
    console.log(`Send notification to ${userId}`);
    // TODO: API call
  };

  return (
    <div className="users-management">
      <div className="page-header">
        <h1>User Management</h1>
        <div className="header-stats">
          <span>Total Users: {users.length}</span>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Roles</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <button className="btn-secondary">📨 Send Bulk Notification</button>
      </div>

      {/* Users Table */}
      <div className="table-wrapper">
        <table className="users-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Status</th>
              <th>Join Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td className="user-name">{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    className={`role-select ${getRoleClass(user.role)}`}
                  >
                    {roles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <span className={`status-badge ${user.status === 'Active' ? 'stock-in' : 'stock-out'}`}>
                    {user.status}
                  </span>
                </td>
                <td>{user.joinDate}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn-icon"
                      onClick={() => handleSendNotification(user.id)}
                      title="Send notification"
                    >
                      💬
                    </button>
                    <button className="btn-icon" title="View profile">
                      👁️
                    </button>
                    <button className="btn-icon delete" title="Delete user">
                      🗑️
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
