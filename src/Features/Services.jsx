import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleActive } from './servicesSlice';
import { useNavigate } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import BookingModal from './BookingModels'; // new
import './Services.css';

export default function Services() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const services = useSelector((state) => state.services.list);

  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [form, setForm] = useState({ name: '', date: '' });

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const filtered = services.filter((s) =>
    s.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e, service) => {
    e.preventDefault();
    setSelectedService(service);
    setShowModal(true);
    setForm({ name: '', date: '' });

    // ✅ Navigate to blog page after showing modal
    navigate('/blog');
  };

  return (
    <div className="bg-dark text-light py-5">
      <div className="container">
        <h2 className="text-center text-warning fw-bold mb-4" data-aos="fade-down">
          Explore Airline Services
        </h2>

        {/* Search Input */}
        <div className="mb-4 text-center">
          <input
            type="text"
            placeholder="Search Services..."
            className="form-control w-50 mx-auto"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="row g-4">
          {filtered.map((service) => (
            <div
              key={service.id}
              className="col-md-6 col-lg-3"
              data-aos="fade-up"
              data-aos-delay={service.id * 100}
            >
              <div className="card h-100 border-0 shadow-lg rounded-4">
                <img
                  src={service.image}
                  className="card-img-top"
                  alt={service.title}
                  style={{ height: '160px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column justify-content-between">
                  <h5 className="card-title text-dark fw-bold">{service.title}</h5>
                  <p className="text-muted">{service.desc}</p>

                  {/* Booking Form */}
                  <form onSubmit={(e) => handleSubmit(e, service)}>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="form-control my-2"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    <input
                      type="date"
                      className="form-control mb-2"
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                    />
                    <button className="btn btn-warning w-100 fw-bold" type="submit">
                      Book Now
                    </button>
                  </form>

                  {/* Mock Flight Info */}
                  <div className="mt-3">
                    <p className="text-success small">
                      Next flight: {['10:30 AM', '1:45 PM', '4:15 PM'][service.id % 3]}
                    </p>
                  </div>
                </div>

                {/* Airline badge */}
                <div className="bg-light text-center p-2">
                  <img src={service.badge} style={{ height: '200px' }} alt="Hosted" />
                  <div className="small text-muted">Hosted by Airline</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        <BookingModal show={showModal} service={selectedService} onClose={() => setShowModal(false)} />
      </div>
    </div>
  );
}
