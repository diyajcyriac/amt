import React from 'react';
import './Subscribe.css';

const Subscribe = () => {
  return (
    <section className="subscribe-section">
      <img src="/assets/star.png" className="star-icon" alt="Star" />
      <img src="/assets/q-icon.png" className="q-icon" alt="Quote" />
      
      <h2>Lorem Ipsum is simply dummy text of the printing.</h2>
      
      <div className="subscribe-box">
        <input 
          type="email" 
          placeholder="Enter your email" 
          className="subscribe-input"
        />
        <button className="subscribe-btn">SUBSCRIBE</button>
      </div>
    </section>
  );
};

export default Subscribe;