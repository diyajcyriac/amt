import React from 'react';
import './Hero.css';
// Note: You'll need to place your images in public/assets/ folder
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-radial-bg"></div>
      <div className="hero-content">
        <div className="hero-text">
          <h1>
            Experienced <span className="highlight">mobile and web</span> applications
            and website builders measuring.
          </h1>
          <p>
            KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
            applications and website builders measuring dozens of completed
            projects. We build and develop mobile applications for several top
            platforms, including Android & iOS.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Contact us</a>
            <a href="#more" className="btn btn-outline">View more</a>
          </div>
        </div>
        <div className="hero-img">
          <img
            src="/assets/hero-image.png"
            alt="Hero Image"
            className="hero-inner-img"
          />
          <img src="/assets/hero1.png" alt="Hero 1" className="hero-abs hero1" />
          <img src="/assets/hero2.png" alt="Hero 2" className="hero-abs hero2" />
          <img src="/assets/hero3.png" alt="Hero 3" className="hero-abs hero3" />
        </div>
      </div>
    </section>
  );
};

export default Hero;