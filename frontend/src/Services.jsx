import React from "react";
import { FaUserTie, FaSearch, FaEdit, FaTrash, FaChartLine, FaShieldAlt } from "react-icons/fa";

export default function Services() {
  const services = [
    { icon: <FaUserTie />, iconClass: "icon-purple", title: "Employee Management", desc: "Add, view and manage complete employee records with a few clicks." },
    { icon: <FaSearch />, iconClass: "icon-cyan",   title: "Search & Filter",      desc: "Instantly find employees by name, role, department, or ID." },
    { icon: <FaEdit />,    iconClass: "icon-green",  title: "Update Records",       desc: "Edit any employee detail anytime with full audit trail." },
    { icon: <FaTrash />,   iconClass: "icon-pink",   title: "Delete Records",       desc: "Safely remove outdated or obsolete employee data." },
    { icon: <FaChartLine />,iconClass:"icon-orange", title: "Performance Tracking", desc: "Monitor employee performance metrics and growth trends." },
    { icon: <FaShieldAlt />,iconClass:"icon-yellow", title: "Secure Data",          desc: "Enterprise-grade encryption keeps your workforce data protected." },
  ];
  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header">
          <h1>Our <span>Services</span></h1>
          <p>Smart, powerful solutions to manage your workforce efficiently</p>
        </div>
        <div className="row g-4 justify-content-center">
          {services.map((s, i) => (
            <div key={i} className="col-lg-4 col-md-6">
              <div className="feat-card">
                <div className={`card-icon ${s.iconClass}`}>{s.icon}</div>
                <h5>{s.title}</h5>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="page-footer"><small>© 2026 Employee Management System | All Rights Reserved</small></div>
      </div>
    </div>
  );
}
