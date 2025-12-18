import React from 'react';
import './Clients.css';

const Clients = () => {
  const clientLogos = [
    { src: '/assets/beneoshop.png', alt: 'Benoshop' },
    { src: '/assets/caspio.png', alt: 'Caspio' },
    { src: '/assets/hypergrid.png', alt: 'Hypergrid' },
    { src: '/assets/leotrippi.png', alt: 'Leo Trippi' }
  ];

  return (
    <section className="clients-section">
      <h3>You will be in good Company</h3>
      <div className="clients-logos">
        {clientLogos.map((logo, index) => (
          <img
            key={index}
            src={logo.src}
            alt={logo.alt}
            className="client-logo"
          />
        ))}
      </div>
    </section>
  );
};

export default Clients;