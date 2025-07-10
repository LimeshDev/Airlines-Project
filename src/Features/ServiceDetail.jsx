// src/Pages/ServiceDetail.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = useSelector((state) =>
    state.services.list.find((s) => s.id === parseInt(id))
  );

  if (!service) {
    return (
      <div className="container text-center py-5 text-danger">
        <h2>Service Not Found</h2>
        <button className="btn btn-outline-warning mt-3" onClick={() => navigate('/services')}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Service Image */}
        <div className="col-md-6 mb-4">
          <img
            src={service.image}
            className="img-fluid rounded shadow"
            alt={service.title}
            style={{ maxHeight: '400px', objectFit: 'cover', width: '100%' }}
          />
        </div>

        {/* Content */}
        <div className="col-md-6">
          <h2 className="fw-bold text-primary mb-3">{service.title}</h2>
          <p className="lead">{service.desc}</p>
          <div className="mt-4">
            <img
              src={service.badge}
              alt="Airline Hosted"
              style={{ height: '40px', objectFit: 'contain' }}
            />
            <div className="small text-muted">Hosted by Airline Partner</div>
          </div>
          <button className="btn btn-warning mt-4 fw-bold" onClick={() => navigate('/services')}>
            ← Back to Services
          </button>
        </div>
      </div>
    </div>
  );
}
