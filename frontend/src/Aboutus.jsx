import React from "react";
import { FaUsers, FaBullseye, FaLaptopCode, FaShieldAlt, FaRocket } from "react-icons/fa";

export default function Aboutus() {
  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header">
          <h1>About <span>Our Platform</span></h1>
          <p>Simplifying employee data management with modern, intelligent technology</p>
        </div>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="feat-card">
              <div className="card-icon icon-purple"><FaRocket /></div>
              <h5>About EMS</h5>
              <p>EMS helps organizations manage employee records efficiently, replacing manual processes with intelligent automation.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="feat-card">
              <div className="card-icon icon-cyan"><FaUsers /></div>
              <h5>Employee Management</h5>
              <p>Add, update, and manage your entire workforce with intuitive tools built for modern HR teams.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="feat-card">
              <div className="card-icon icon-green"><FaBullseye /></div>
              <h5>Boost Productivity</h5>
              <p>Automate repetitive tasks and free your team to focus on strategic initiatives that drive growth.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="feat-card">
              <div className="card-icon icon-orange"><FaLaptopCode /></div>
              <h5>Modern Technology</h5>
              <p>Built with React, Spring Boot, and industry-standard security — a tech stack that scales with you.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="feat-card">
              <div className="card-icon icon-pink"><FaShieldAlt /></div>
              <h5>Our Purpose</h5>
              <p>Reduce manual work, improve data accuracy, and enable smarter workforce decisions through automation.</p>
            </div>
          </div>
        </div>
        <div className="page-footer">
          <small>© 2026 Employee Management System · Built with ❤ for modern organizations</small>
        </div>
      </div>
    </div>
  );
}
