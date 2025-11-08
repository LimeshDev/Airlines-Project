import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./About.css";

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="about-section">
      <div className="about-header text-center">
        <h2 data-aos="fade-down"> About FlyNext Airlines</h2>
        <p data-aos="fade-up">
          Experience luxury, comfort, and technology that redefines air travel.
        </p>
      </div>

      <div className="about-container">
        <div className="about-text" data-aos="fade-right">
          <h3>Who We Are</h3>
          <p>
            At <strong>FlyNext Airlines</strong>, we go beyond just connecting
            destinations. We connect dreams. Our mission is to make your journey
            as memorable as your destination — with world-class service, safety,
            and speed.
          </p>
          <ul>
            <li>🛫 Modern & eco-efficient aircrafts</li>
            <li>👨‍✈️ Expert and friendly cabin crew</li>
            <li>🌐 Global network across 60+ destinations</li>
          </ul>
        </div>

        <div className="about-image" data-aos="fade-left">
          <img
            src="https://t4.ftcdn.net/jpg/02/85/76/77/360_F_285767795_exgwPzH0zaLSbnc89ex7Mza2egAs4YiY.jpg"
            alt="Luxury Jet"
          />
        </div>
      </div>

      <div className="about-mission">
        <div className="mission-card" data-aos="zoom-in">
          <h3>🎯 Our Mission</h3>
          <p>
            To redefine modern air travel by combining comfort, punctuality, and
            innovation — creating experiences that feel effortless and elegant.
          </p>
        </div>
        <div className="mission-card" data-aos="zoom-in" data-aos-delay="150">
          <h3>🌍 Our Vision</h3>
          <p>
            To become a global leader in aviation by providing premium service
            that inspires travelers worldwide.
          </p>
        </div>
        <div className="mission-card" data-aos="zoom-in" data-aos-delay="300">
          <h3>💎 Our Values</h3>
          <p>
            Safety, integrity, excellence, and customer delight — these are the
            wings that lift every FlyNext flight.
          </p>
        </div>
      </div>

      <div className="flight-banner" data-aos="fade-up">
        <div className="flight-text">
          <h2>Fly Smarter. Fly Higher. FlyNext.</h2>
          <p>
            Discover the next generation of air travel — comfort meets class.
          </p>
        </div>
        <img
          src="https://cdn-icons-png.flaticon.com/512/201/201623.png"
          alt="Flying Plane"
          className="plane-img"
        />
      </div>
    </section>
  );
}
