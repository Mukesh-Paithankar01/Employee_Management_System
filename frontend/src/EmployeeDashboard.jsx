import React from 'react';
import { Link } from 'react-router-dom';

export default function EmployeeDashboard() {
  return (
    <div className="dashboard-wrapper employee">
      <div className="dashboard-content">

        <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🌟</div>
        <h1>Employee Dashboard</h1>
        <p style={{ marginBottom: '2rem' }}>Welcome! Explore your team, check services, and stay connected with your organisation.</p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/showemp" className="dash-btn-primary">👥 View Team</Link>
          <Link to="/services" className="dash-btn-secondary">⚡ Services</Link>
          <Link to="/applyleave" className="dash-btn-secondary">📋 Apply Leave</Link>
          <Link to="/leavehistory" className="dash-btn-secondary">📁 My Leaves</Link>
        </div>
      </div>
    </div>
  );
}
