import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function CommonNav() {
  let navigate = useNavigate();
  return (
    <nav className="ems-nav navbar navbar-expand-lg">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">✦ EMS</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#commonNavbar">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="commonNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><Link to="/home" className="nav-link">🏠 Home</Link></li>
            <li className="nav-item"><Link to="/aboutus" className="nav-link">💡 About Us</Link></li>
            <li className="nav-item"><Link to="/contactus" className="nav-link">📬 Contact</Link></li>
            <li className="nav-item"><Link to="/services" className="nav-link">⚡ Services</Link></li>
          </ul>
          <div className="d-flex align-items-center ms-auto">
            <button className="btn-signin" onClick={() => navigate('/registeruser')}>Sign In →</button>
          </div>
        </div>
      </div>
    </nav>
  );
}
