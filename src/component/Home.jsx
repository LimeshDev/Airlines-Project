import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addPassenger } from '../Features/airlinesSlice';
import { useNavigate } from 'react-router-dom'; // 👈 Add this line
import './Home.css';

export default function Home() {
  const [name, setName] = useState('');
  const dispatch = useDispatch();
  const passengers = useSelector((state) => state.airline.passengers);
  const navigate = useNavigate(); // 👈 Create navigate function

  const handleAdd = () => {
    if (name.trim()) {
      dispatch(addPassenger({ id: Date.now(), name }));
      setName('');
    }
  };

  const handleBookNow = () => {
    navigate('/service'); // 👈 Redirect to /service page
  };

  return (
    <div className="home-wrapper">
      {/* Header Section */}
      <div className="position-relative w-100 m-0 p-0">
        <img
          className="vw-100 vh-100"
          src="https://bloximages.newyork1.vip.townnews.com/telegraphherald.com/content/tncms/assets/v3/editorial/2/fb/2fb6463a-5266-11ee-875f-275abd223a89/650204158bbd5.image.jpg?crop=1400%2C1050%2C286%2C0"
          alt="Airplane"
          style={{ filter: 'brightness(0.6)' }}
        />
        <div
          className="position-absolute top-50 start-0 translate-middle-y text-white ps-5"
          style={{ maxWidth: '600px' }}
        >
          <h2 className="display-6 fw-bold text-warning">Flynext</h2>
          <h1 className="display-4 fw-bold">Book a private jet instantly</h1>
          <p className="lead">
            Curly Airline proudly raises the bar and exceeds the standard for luxury and corporate private jet charter services. <br />
            We pride ourselves on offering a professional service.
          </p>
          <button className="btn btn-dark text-light mt-3" onClick={handleBookNow}>
            Book Now
          </button>
        </div>
      </div>

      {/* Redux Passenger Section */}
      {/* <div className="container bg-dark text-light rounded-4 shadow p-4 my-5">
        <h2 className="text-warning">Passenger List</h2>
        <div className="d-flex flex-column flex-md-row gap-2">
          <input
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter passenger name"
          />
          <button className="btn btn-warning text-dark" onClick={handleAdd}>
            Add
          </button>
        </div>

        <ul className="list-group mt-0">
          {passengers.map((p) => (
            <li className="list-group-item bg-secondary text-light" key={p.id}>
              {p.name}
            </li>
          ))}
        </ul>
      </div> */}
    </div>
  );
}
