// src/Components/BookingModal.jsx
import React from 'react';

export default function BookingModal({ show, onClose, service }) {
  if (!show) return null;

  return (
    <div className="modal fade show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content bg-light">
          <div className="modal-header">
            <h5 className="modal-title text-success">Booking Confirmed!</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p>You have successfully booked:</p>
            <h5>{service.title}</h5>
            <p>Thank you for choosing our airline services ✈️</p>
          </div>
        </div>
      </div>
    </div>
  );
}
