import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addPassenger } from '../Features/airlinesSlice';
import { useNavigate } from 'react-router-dom'; 
import './home.css';

export default function Home() {
  const [name, setName] = useState('');
  const dispatch = useDispatch();
  const passengers = useSelector((state) => state.airline.passengers);
  const navigate = useNavigate(); 

  const handleAdd = () => {
    if (name.trim()) {
      dispatch(addPassenger({ id: Date.now(), name }));
      setName('');
    }
  };

  const handleBookNow = () => {
    navigate('/service'); 
  };

  return (
    <div className="home-wrapper">
      <div className="position-relative w-100 m-0 p-0">
        <img
          className="vh-100 vw-100"
          src="https://bloximages.newyork1.vip.townnews.com/telegraphherald.com/content/tncms/assets/v3/editorial/2/fb/2fb6463a-5266-11ee-875f-275abd223a89/650204158bbd5.image.jpg?crop=1400%2C1050%2C286%2C0"
          alt="Airplane"
          style={{ filter: 'brightness(0.6)' }}
        />
        <div
          className="hero-content position-absolute top-50 start-0 translate-middle-y ps-5 text-white"
          style={{ maxWidth: '600px' }}
        >
          <h2 className="display-6 fw-bold text-warning">Flynext</h2>
          <h1 className="display-4 fw-bold">Book a private jet instantly</h1>
          <p className="lead">
            <strong>
              Curly Airline proudly raises the bar and exceeds the standard for luxury and corporate private jet charter services. <br />
              We pride ourselves on offering a professional service.
            </strong>
          </p>
          <button className="hero-btn" onClick={() => navigate('/contact')}>
            Book Now
          </button> 
        </div>
      </div>
    </div>
  );
}
