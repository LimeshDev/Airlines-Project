import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { sendMessage } from "../Features/ContactSlice";
import { FaPlaneDeparture, FaPlaneArrival } from "react-icons/fa";
import { MdDateRange } from "react-icons/md";
import jsPDF from "jspdf";
import "jspdf-autotable";
import "./Contact.css";

const flightsData = [
  { from: "New York", to: "London", distance: 5567 },
  { from: "Paris", to: "Dubai", distance: 5247 },
  { from: "Mumbai", to: "Singapore", distance: 3780 },
  { from: "Los Angeles", to: "Tokyo", distance: 5470 },
  { from: "Delhi", to: "London", distance: 6710 },
];

export default function ContactUs() {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    from: "",
    to: "",
    date: "",
    passengers: 1,
    subject: "",
    message: "",
  });

  const [flightInfo, setFlightInfo] = useState({
    flightName: "",
    distance: 0,
    price: 0,
  });

  useEffect(() => {
    const flight = flightsData.find(
      (f) => f.from === formData.from && f.to === formData.to
    );
    if (flight) {
      const pricePerKm = 8.5; // ₹8.5 per km example
      setFlightInfo({
        flightName: `Flynext Airways ${flight.from} → ${flight.to}`,
        distance: flight.distance,
        price: (flight.distance * pricePerKm * formData.passengers).toFixed(2),
      });
    } else {
      setFlightInfo({ flightName: "", distance: 0, price: 0 });
    }
  }, [formData.from, formData.to, formData.passengers]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePassengerChange = (increment) => {
    setFormData((prev) => ({
      ...prev,
      passengers: Math.max(1, prev.passengers + increment),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(sendMessage({ ...formData, flightInfo }));
    setShowModal(true);
  };

  const downloadTicket = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("✈️ Flynext Airways Ticket", 70, 20);
    doc.autoTable({
      startY: 30,
      head: [["Field", "Details"]],
      body: [
        ["Passenger Name", formData.name],
        ["From", formData.from],
        ["To", formData.to],
        ["Date", formData.date],
        ["Passengers", formData.passengers],
        ["Flight", flightInfo.flightName],
        ["Distance", `${flightInfo.distance} km`],
        ["Total Price", `₹${flightInfo.price}`],
      ],
    });
    doc.save(`${formData.name}_Flynext_Ticket.pdf`);
  };

  return (
    <div className="contact-section py-5">
      <h1 className="text-center text-light mb-4">
        Contact & Flight Booking 
      </h1>
      <div className="container d-flex flex-wrap justify-content-between gap-4">
        {/* Left Info Box */}
        <div className="contact-left flex-fill p-4 rounded-4 shadow">
          <h5 className="fw-semibold text-warning">Talk to Us</h5>
          <h2 className="fw-bold mb-3 text-white">
            Have Questions? <br /> We’re Here to Help
          </h2>
          <p className="text-light">
            Choose from a variety of private jets and book instantly. 
            Our team ensures a seamless, luxury flying experience.
          </p>
        </div>

        {/* Booking Form */}
        <form
          className="contact-form flex-fill bg-white rounded-4 p-4 shadow"
          onSubmit={handleSubmit}
        >
          <h5 className="fw-bold mb-3 text-center">Book Your Flight</h5>

          <div className="row g-3">
            <div className="col-md-6">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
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
                placeholder="Email Address"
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
                placeholder="Phone Number"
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
              </select>
            </div>

            {/* Flight Inputs */}
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text">
                  <FaPlaneDeparture />
                </span>
                <input
                  type="text"
                  name="from"
                  placeholder="From"
                  className="form-control"
                  value={formData.from}
                  onChange={handleChange}
                  list="locations"
                  required
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text">
                  <FaPlaneArrival />
                </span>
                <input
                  type="text"
                  name="to"
                  placeholder="To"
                  className="form-control"
                  value={formData.to}
                  onChange={handleChange}
                  list="locations"
                  required
                />
              </div>
            </div>

            <datalist id="locations">
              <option value="New York" />
              <option value="London" />
              <option value="Paris" />
              <option value="Dubai" />
              <option value="Mumbai" />
              <option value="Singapore" />
              <option value="Los Angeles" />
              <option value="Tokyo" />
              <option value="Delhi" />
            </datalist>

            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text">
                  <MdDateRange />
                </span>
                <input
                  type="date"
                  name="date"
                  className="form-control"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="col-md-6 d-flex align-items-center">
              <label className="me-3 fw-semibold">Passengers:</label>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => handlePassengerChange(-1)}
              >
                -
              </button>
              <span className="px-3">{formData.passengers}</span>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => handlePassengerChange(1)}
              >
                +
              </button>
            </div>

            {flightInfo.flightName && (
              <div className="col-12 mt-3 bg-light p-3 rounded">
                <p><strong>Flight:</strong> {flightInfo.flightName}</p>
                <p><strong>Distance:</strong> {flightInfo.distance} km</p>
                <p><strong>Total Price:</strong> ₹{flightInfo.price}</p>
              </div>
            )}

            <div className="col-12">
              <textarea
                name="message"
                rows="3"
                className="form-control"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 text-end">
              <button
                type="submit"
                className="btn btn-primary rounded-pill px-4 fw-bold"
              >
                Submit Booking →
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Modal Popup */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h4 className="text-center text-primary mb-3"> Booking Confirmed!</h4>
            <p><strong>Name:</strong> {formData.name}</p>
            <p><strong>From:</strong> {formData.from}</p>
            <p><strong>To:</strong> {formData.to}</p>
            <p><strong>Date:</strong> {formData.date}</p>
            <p><strong>Passengers:</strong> {formData.passengers}</p>
            <p><strong>Flight:</strong> {flightInfo.flightName}</p>
            <p><strong>Total Price:</strong> ₹{flightInfo.price}</p>

            <div className="text-center mt-3">
              <button
                className="btn btn-success me-2"
                onClick={downloadTicket}
              >
                Download Ticket (PDF)
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setShowModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
