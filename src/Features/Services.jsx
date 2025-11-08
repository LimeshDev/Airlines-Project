import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleActive } from './servicesSlice';
import { useNavigate } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import BookingModal from './BookingModels';
import './Services.css';



export default function Services() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const services = useSelector((state) => state.services.list);

  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [formStates, setFormStates] = useState({}); 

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

    
    setFormStates((prev) => ({
      ...prev,
      [service.id]: { name: '', date: '' },
    }));

    navigate('/blog');
  };

  return (
    <div className="bg-dark text-light py-4">
      <div className="container">
        <div className="bg-dark text-light py-2 services-wrapper">
          <div className="container">
            <h2 className="text-center text-warning fw-bold" data-aos="fade-down">
              Explore Airline Services
            </h2>
            
          </div>
        </div>


        
        <div className="mb-4 text-center search-input-wrapper">
          <input
            type="text"
            placeholder="Search Services..."
            className="form-control mb-3 w-50 mx-auto"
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

                
                  <form onSubmit={(e) => handleSubmit(e, service)}>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="form-control my-2"
                      required
                      value={formStates[service.id]?.name || ''}
                      onChange={(e) =>
                        setFormStates((prev) => ({
                          ...prev,
                          [service.id]: {
                            ...prev[service.id],
                            name: e.target.value,
                          },
                        }))
                      }
                    />
                    <input
                      type="date"
                      className="form-control mb-2"
                      required
                      value={formStates[service.id]?.date || ''}
                      onChange={(e) =>
                        setFormStates((prev) => ({
                          ...prev,
                          [service.id]: {
                            ...prev[service.id],
                            date: e.target.value,
                          },
                        }))
                      }
                    />
                    <button className="btn btn-warning w-100 fw-bold" type="submit">
                      Book Now
                    </button>
                  </form>

                  
                  <div className="mt-3">
                    <p className="text-success small">
                      Next flight: {['10:30 AM', '1:45 PM', '4:15 PM'][service.id % 3]}
                    </p>
                  </div>
                </div>

                
                <div className="bg-light text-center p-2">
                  <img src={service.badge} style={{ height: '200px' }} alt="Hosted" />
                  <div className="small text-muted">Hosted by Airline</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      
        <BookingModal
          show={showModal}
          service={selectedService}
          onClose={() => setShowModal(false)}
        />
      </div>
    </div>
  );
}
