// src/Component/ContactUs.jsx

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { sendMessage } from '../Features/ContactSlice';
import './Contact.css'; // You’ll need to style this

export default function ContactUs() {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(sendMessage(formData));
    alert('Message Sent Successfully!');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-section">
      <h1 className='text-center'>Contact Us</h1>
      <div className="container d-flex flex-wrap justify-content-between align-items-start py-1">
        {/* Left Content */}
        <div className="contact-left" style={{ flex: '1', minWidth: '300px', marginBottom: '30px' }}>
          <h6 className="text-warning fw-semibold">Talk to us</h6>
          <h2 className="fw-bold mb-3">Any Question? <br /> Fell Free to Contact</h2>
          <p className="text-muted mb-4">
            With a vast array of popular private planes to choose from,
            travelling by private jet charter is the most efficient
          </p>
          <div className="social-icons d-flex gap-3">
            <i className="bi bi-twitter fs-4"></i>
            <i className="bi bi-youtube fs-4"></i>
            <i className="bi bi-instagram fs-4"></i>
          </div>
        </div>

        {/* Right Form */}
        <form className="contact-form bg-white rounded-4 p-4 shadow" onSubmit={handleSubmit} style={{ flex: '1', minWidth: '300px', maxWidth: '600px' }}>
          <div className="row g-3">
            <div className="col-md-6">
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                className="form-control"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6">
              <select
                name="subject"
                className="form-select"
                value={formData.subject}
                onChange={handleChange}
              >
                <option value="">Subject</option>
                <option value="Booking">Booking</option>
                <option value="Support">Support</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="col-12">
              <textarea
                name="message"
                rows="4"
                className="form-control"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-12 text-end">
              <button type="submit" className="btn btn-warning px-4 rounded-pill fw-bold">
                Submit Now →
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
