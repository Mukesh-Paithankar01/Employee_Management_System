import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function AdminNav() {
  let user = JSON.parse(localStorage.getItem("userinfo"));
  let navigate = useNavigate();
  let logout = () => { localStorage.removeItem("userinfo"); localStorage.removeItem("loggedin"); navigate("/"); };
  return (
    <nav className="ems-nav navbar navbar-expand-lg">
      <div className="container-fluid">
        <a className="navbar-brand" to="#">✦ EMS</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#adminNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="adminNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><Link to="/home" className="nav-link active">🏠 Home</Link></li>
            <li className="nav-item"><Link to="/addemp" className="nav-link">➕ Add Employee</Link></li>
            <li className="nav-item"><Link to="/viewemp" className="nav-link">👥 View Employees</Link></li>
            <li className="nav-item"><Link to="/adminleaves" className="nav-link">📋 Leave Requests</Link></li>
            <li className="nav-item"><Link to="/aboutus" className="nav-link">💡 About</Link></li>
            <li className="nav-item"><Link to="/services" className="nav-link">⚡ Services</Link></li>
            <li className="nav-item"><Link to="/contactus" className="nav-link">📬 Contact</Link></li>
            
          </ul>
          <div className="d-flex align-items-center gap-3">
            {user && <span className="nav-greeting">👋 {user.username}</span>}
            <div className="nav-search d-flex">
              <input className="form-control" type="search" placeholder="Search..." style={{ maxWidth: '170px' }} />
              <button className="btn-search">Go</button>
            </div>
            <button className="btn-logout" onClick={logout}>Logout</button>
          </div>
        </div>
      </div>
    </nav>
  );
}
