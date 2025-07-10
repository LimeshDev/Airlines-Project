// src/Component/AirgraphBlog.jsx

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectBlog } from '../Features/BlogSlice';
import { useNavigate } from 'react-router-dom';
import './Blog.css'; // <-- CSS file

export default function AirgraphBlog() {
  const blogs = useSelector((state) => state.blog.blogs);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleViewTicket = (blog) => {
    dispatch(selectBlog(blog));
    alert("✅ Booking Done!");
    navigate('/contact'); // ✅ Navigate to Contact Section
  };

  return (
    <div className="blog-section">
      <h2 className="blog-title">✈️ Our Airgraph Flights</h2>
      <div className="blog-grid">
        {blogs.slice(0, 8).map((item) => (
          <div className="blog-card" key={item.id}>
            <img src={item.image} alt={item.name} className="flight-img" />
            <div className="blog-content">
              <h3>{item.name}</h3>
              <p><strong>🔢 No:</strong> {item.number}</p>
              <p><strong>📅 Date:</strong> {item.date}</p>
              <p><strong>🕒 Time:</strong> {item.time}</p>
              <p><strong>🌍 Route:</strong> {item.route}</p>
              <p><strong>💸 Rate:</strong> ₹{item.ticketRate}</p>
              <button className="ticket-btn" onClick={() => handleViewTicket(item)}>
                🎫 View Ticket
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
