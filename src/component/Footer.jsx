import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaPlaneDeparture } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-section text-light">
      <div className="container py-5 px-3">
        <div className="row gy-4 justify-content-between">

          {/* ✈️ Brand + About */}
          <div className="col-md-4 text-center text-md-start">
            <h3 className="footer-logo d-flex align-items-center justify-content-center justify-content-md-start">
              <FaPlaneDeparture className="me-2 text-info" /> FlyNext
            </h3>
            <p className="footer-about mt-2">
              Experience luxury, comfort, and speed with FlyNext Airlines.  
              Your premium private jet service — where every flight feels first class.
            </p>
          </div>

          {/* 🌐 Quick Links */}
          <div className="col-md-3 text-center">
            <h5 className="fw-semibold text-info mb-3">Quick Links</h5>
            <ul className="list-unstyled footer-links">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/about" className="footer-link">About</Link></li>
              <li><Link to="/service" className="footer-link">Services</Link></li>
              <li><Link to="/blog" className="footer-link">Blog</Link></li>
              <li><Link to="/contact" className="footer-link">Contact</Link></li>
            </ul>
          </div>

          {/* 📞 Contact + Socials */}
          <div className="col-md-4 text-center text-md-end">
            <h5 className="fw-semibold text-info mb-3">Get in Touch</h5>
            <p className="m-0">📍 45 Skyview Tower, London</p>
            <p className="m-0">📞 +44 800 123 4567</p>
            <p className="m-0">✉️ support@flynext.com</p>

            <div className="social-icons mt-3">
              <a href="#" className="social-btn"><FaFacebookF /></a>
              <a href="#" className="social-btn"><FaTwitter /></a>
              <a href="#" className="social-btn"><FaInstagram /></a>
            </div>
          </div>

        </div>

        {/* 🔻 Bottom Section */}
        <div className="footer-bottom mt-4 pt-3 border-top border-secondary text-center">
          <p className="mb-0 text-secondary">
            © 2025 FlyNext Airlines — All Rights Reserved ✈️
          </p>
        </div>
      </div>
    </footer>
  );
}
