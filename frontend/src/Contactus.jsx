import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

export default function Contactus() {
  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header">
          <h1>Contact <span>Us</span></h1>
          <p>We'd love to hear from you! Get in touch with our support team anytime.</p>
        </div>
        <div className="row g-4 justify-content-center">
          <div className="col-md-4">
            <div className="contact-card">
              <h4>📍 Get In Touch</h4>
              <p><FaMapMarkerAlt className="contact-icon" /> Pune, Maharashtra, India</p>
              <p><FaPhoneAlt className="contact-icon" /> +91 7447668215</p>
              <p><FaEnvelope className="contact-icon" /> support@ems.com</p>
              <hr style={{borderColor:'rgba(124,58,237,0.1)', margin:'1.25rem 0'}} />
              <p><FaClock className="contact-icon" /> Mon – Fri: 9 AM – 6 PM</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="contact-card">
              <h4>💌 Send Message</h4>
              <div className="mb-3"><input type="text" className="form-control" placeholder="Full Name" /></div>
              <div className="mb-3"><input type="email" className="form-control" placeholder="Email Address" /></div>
              <div className="mb-3"><textarea className="form-control" rows="4" placeholder="Your message..."></textarea></div>
              <button className="btn-send">Send Message ✨</button>
            </div>
          </div>
          <div className="col-md-4">
            <div className="contact-card">
              <h4>⚡ Quick Support</h4>
              <p style={{color:'#9ca3af', fontSize:'0.78rem', letterSpacing:'1px', textTransform:'uppercase', marginBottom:'1rem'}}>Common help topics</p>
              <ul className="support-list">
                <li>Add new employees</li>
                <li>Update employee details</li>
                <li>Search & filter records</li>
                <li>Delete employees</li>
                <li>Reset passwords</li>
              </ul>
              <button className="btn-help">Visit Help Center →</button>
            </div>
          </div>
          <div className="col-md-6">
            <div className="contact-card">
              <h4>🗺️ Our Location</h4>
              <div className="contact-map">
                <iframe title="EMS Location" src="https://www.google.com/maps?q=Pune,Maharashtra&output=embed"
                  width="100%" height="260" style={{border:0, display:'block'}} allowFullScreen="" loading="lazy"></iframe>
              </div>
            </div>
          </div>
        </div>
        <div className="page-footer"><small>© 2026 Employee Management System | All Rights Reserved</small></div>
      </div>
    </div>
  );
}
