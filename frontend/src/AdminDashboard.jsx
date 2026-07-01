import React from 'react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  return (
    <div className="dashboard-wrapper admin">

      <div className="dashboard-content">
        <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🛡️</div>
        <h1>Admin Dashboard</h1>
        <p style={{ marginBottom: '2rem' }}>Welcome back! Manage employees, view reports, and configure your system from here.</p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/home" className="dash-btn-primary">🏠Home</Link>
          <Link to="/addemp" className="dash-btn-secondary">➕ Add Employee</Link>
          <Link to="/adminleaves" className="dash-btn-secondary">📋 Leave Requests</Link>
        </div>
      </div>
    </div>
  );
}
