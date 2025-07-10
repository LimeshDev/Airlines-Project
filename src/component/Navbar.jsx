import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom'; // ⬅️ useNavigate added
import './Navbar.css';

export default function Navbar() {
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate(); // ⬅️ hook for navigation

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const input = searchText.trim().toLowerCase();

      // ✅ Match route based on input
      if (input === 'home') navigate('/');
      else if (input === 'about') navigate('/about');
      else if (input === 'services' || input === 'service') navigate('/service');
      else if (input === 'blog') navigate('/blog');
      else if (input === 'contact') navigate('/contact');
      else alert('❌ Page not found');

      setSearchText(''); // Clear after navigation
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm px-3 py-2 m-0 sticky-top">
      <div className="container-fluid">
        <Link className="navbar-brand fs-4 fw-semibold text-info" to="/">
          ✈️ FlyNext
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto d-flex align-items-center gap-lg-3 gap-2 text-center">
            <li className="nav-item">
              <NavLink to="/" className="nav-link fs-6" end>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className="nav-link fs-6">
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/service" className="nav-link fs-6">
                Services
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/blog" className="nav-link fs-6">
                Blog
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact" className="nav-link fs-6">
                Contact
              </NavLink>
            </li>

            {/* ✅ Updated Search Bar with Enter detection */}
            <li className="nav-item d-none d-md-block">
              <input
                className="form-control form-control-sm search-bar"
                type="search"
                placeholder="🔍 Search flights..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                onKeyDown={handleSearchSubmit}
              />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
