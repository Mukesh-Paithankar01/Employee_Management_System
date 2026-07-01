import React from 'react';

export default function Firstpage() {
  return (
    <div className="hero-section">
      <div className="hero-badge">⚡ Workforce Intelligence Platform</div>
      <h1 className="hero-title">
        Welcome to the<br />
        <span className="highlight">Employee Management</span> System
      </h1>
      <p className="hero-subtitle">
        Streamline your workforce operations, track performance, and manage employee records — all in one beautiful place.
      </p>
      <div className="hero-carousel-wrapper">
        <div id="carouselFirstpage" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#carouselFirstpage" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselFirstpage" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselFirstpage" data-bs-slide-to="2" aria-label="Slide 3"></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="https://akriviahcm.com/blog/wp-content/uploads/2024/01/features-of-employee-management-system.png" className="d-block w-100" alt="EMS Features" />
              <div className="carousel-caption d-none d-md-block">
                <h5>Powerful Employee Management</h5>
                <p>Add, update, and manage all employee records with ease.</p>
              </div>
            </div>
            <div className="carousel-item">
              <img src="https://www.proofhub.com/articles/wp-content/uploads/2023/11/8-Employee-Management-System-Apps-for-Happier-Workplaces.jpg" className="d-block w-100" alt="Analytics" />
              <div className="carousel-caption d-none d-md-block">
                <h5>Real-Time Analytics</h5>
                <p>Monitor workforce metrics and performance at a glance.</p>
              </div>
            </div>
            <div className="carousel-item">
              <img src="https://alp.consulting/wp-content/uploads/2025/04/What-Is-An-Employee-Management-System.webp" className="d-block w-100" alt="Secure" />
              <div className="carousel-caption d-none d-md-block">
                <h5>Secure & Scalable Platform</h5>
                <p>Enterprise-grade security for your employee data.</p>
              </div>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselFirstpage" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselFirstpage" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
    </div>
  );
}
