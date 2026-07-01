import React from 'react';

export default function Home() {
  return (
    <div className="hero-section" style={{paddingTop:'2rem'}}>
      <div className="hero-carousel-wrapper" style={{marginTop:0}}>
        <div id="carouselHome" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#carouselHome" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselHome" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselHome" data-bs-slide-to="2" aria-label="Slide 3"></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="https://www.proofhub.com/articles/wp-content/uploads/2023/11/8-Employee-Management-System-Apps-for-Happier-Workplaces.jpg" className="d-block w-100" alt="EMS" />
              <div className="carousel-caption d-none d-md-block"><h5>Manage Your Workforce</h5><p>Efficient tools for every aspect of the employee lifecycle.</p></div>
            </div>
            <div className="carousel-item">
              <img src="https://kredily.com/wp-content/uploads/2023/01/emp-mng-sys-1024x585.png" className="d-block w-100" alt="Analytics" />
              <div className="carousel-caption d-none d-md-block"><h5>Smart Analytics</h5><p>Gain insights with powerful reporting and performance tracking.</p></div>
            </div>
            <div className="carousel-item">
              <img src="https://alp.consulting/wp-content/uploads/2025/04/What-Is-An-Employee-Management-System.webp" className="d-block w-100" alt="Secure" />
              <div className="carousel-caption d-none d-md-block"><h5>Secure & Reliable</h5><p>Your data protected with enterprise-grade security.</p></div>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselHome" data-bs-slide="prev"><span className="carousel-control-prev-icon"></span></button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselHome" data-bs-slide="next"><span className="carousel-control-next-icon"></span></button>
        </div>
      </div>
    </div>
  );
}
