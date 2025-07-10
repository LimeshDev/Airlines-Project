// src/Component/BlogDetail.jsx

import React from 'react';
import { useSelector } from 'react-redux';

export default function BlogDetail() {
  const blog = useSelector((state) => state.blog.selectedBlog);
  if (!blog) return <h2>No Flight Selected</h2>;

  return (
    <div style={{ padding: '30px', background: '#000', color: '#fff' }}>
      <h2>{blog.name}</h2>
      <img src={blog.image} alt={blog.name} style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }} />
      <p><strong>Date:</strong> {blog.date}</p>
      <p><strong>Time:</strong> {blog.time}</p>
      <p><strong>Route:</strong> {blog.route}</p>
      <p><strong>Ticket Rate:</strong> {blog.ticketRate}</p>
    </div>
  );
}
