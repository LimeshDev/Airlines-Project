import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './About.css';

export default function About() {
  const about = useSelector((state) => state.about);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  if (!about) return <div>Loading...</div>;

  const { title, subtitle, content, image } = about;

  return (
    <div className="about-wrapper bg-dark text-light">
      {/* Main About Section */}
      <div className="container d-flex flex-column flex-lg-row align-items-center gap-5 py-5">
        <div className="about-text w-100" data-aos="fade-right">
          <h2 className="text-warning fw-bold">{title}</h2>
          <h4 className="text-light mb-3">{subtitle}</h4>
          <p className="lead">{content}</p>
        </div>
        <div className="about-image w-100 text-center" data-aos="fade-left">
          <img src={image} alt="About Jet" className="img-fluid rounded shadow-lg" />
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="container my-5">
        <div className="row text-center g-4">
          <div className="col-md-6" data-aos="zoom-in-up">
            <div className="card bg-secondary text-light border-0 h-100 shadow">
              <div className="card-body">
                <h3 className="text-warning fw-bold">Our Mission</h3>
                <p>
                  To redefine luxury air travel through personalized service, cutting-edge safety, and unmatched comfort.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-6" data-aos="zoom-in-up" data-aos-delay="200">
            <div className="card bg-secondary text-light border-0 h-100 shadow">
              <div className="card-body">
                <h3 className="text-warning fw-bold">Our Vision</h3>
                <p>
                  To become the global leader in private aviation by delivering premium experiences that exceed expectations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="container my-5">
        <h2 className="text-warning text-center mb-4" data-aos="fade-up">Why Choose Curly Airlines?</h2>
        <div className="row g-4 text-center">
          <div className="col-md-4" data-aos="flip-left">
            <div className="p-4 bg-black rounded shadow h-100">
              <h4 className="fw-bold text-light">✈️ Luxury Fleet</h4>
              <p className="text-light">Top-class aircraft with ultra-modern interiors and maximum comfort.</p>
            </div>
          </div>
          <div className="col-md-4" data-aos="flip-left" data-aos-delay="150">
            <div className="p-4 bg-black rounded shadow h-100">
              <h4 className="fw-bold text-light">👨‍✈️ Expert Crew</h4>
              <p className="text-light">Our pilots and staff are trained for excellence and professionalism.</p>
            </div>
          </div>
          <div className="col-md-4" data-aos="flip-left" data-aos-delay="300">
            <div className="p-4 bg-black rounded shadow h-100">
              <h4 className="fw-bold text-light">🕐 On-Time Promise</h4>
              <p className="text-light">We value your time. Punctuality and reliability are our core strengths.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-4 bg-black text-secondary">
        &copy; {new Date().getFullYear()} Curly Airlines | Private Jet Services
      </div>
    </div>
  );
}
