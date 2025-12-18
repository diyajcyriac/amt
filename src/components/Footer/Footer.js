import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Column 1: Logo & Description */}
        <div className="footer-col">
          <h3 className="footer-logo">LOGO</h3>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
          <span className="footer-handle">@Lorem</span>
        </div>

        {/* Column 2: About us Links */}
        <div className="footer-col">
          <h4>About us</h4>
          <ul className="footer-links">
            <li><a href="#lorem">Lorem</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#careers">Careers</a></li>
            <li><a href="#contact">Contact us</a></li>
          </ul>
        </div>

        {/* Column 3: Contact & Social */}
        <div className="footer-col">
          <h4>Contact us</h4>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
          <span className="contact-number">+908 89097 890</span>
          
          <div className="social-icons">
            <a href="#facebook" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="#instagram" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="#twitter" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
            <a href="#linkedin" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        Copyright © 2021 Lorem All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;