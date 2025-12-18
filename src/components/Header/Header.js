import React, { useState } from "react";
import "./Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="logo">
        <strong>LOGO</strong>
      </div>

      <button className="mobile-menu-toggle" onClick={toggleMenu}>
        {isMenuOpen ? "✕" : "☰"}
      </button>

      <nav className={`nav ${isMenuOpen ? "active" : ""}`}>
        <a
          href="#home"
          className="nav-link"
          onClick={() => setIsMenuOpen(false)}
        >
          Home
        </a>
        <a
          href="#about"
          className="nav-link"
          onClick={() => setIsMenuOpen(false)}
        >
          About us
        </a>
        <a
          href="#services"
          className="nav-link"
          onClick={() => setIsMenuOpen(false)}
        >
          Services
        </a>
        <a
          href="#blog"
          className="nav-link"
          onClick={() => setIsMenuOpen(false)}
        >
          Blog
        </a>
        <a
          href="#contact"
          className="btn-nav"
          onClick={() => setIsMenuOpen(false)}
        >
          Contact us
        </a>
      </nav>
    </header>
  );
};

export default Header;
