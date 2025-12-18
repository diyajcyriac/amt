import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      iconClass: 'icon-purple',
      title: 'Web Application',
      description: 'Lorem Ipsum is simply'
    },
    {
      iconClass: 'icon-green',
      title: 'SEO',
      description: 'Lorem Ipsum is simply'
    },
    {
      iconClass: 'icon-blue',
      title: 'AR/VR Solutions',
      description: 'Lorem Ipsum is simply'
    },
    {
      iconClass: 'icon-orange',
      title: 'Mobile Applications',
      description: 'Lorem Ipsum is simply'
    }
  ];

  return (
    <section className="services">
      {services.map((service, index) => (
        <div className="service-card" key={index}>
          <div className={`service-icon ${service.iconClass}`}></div>
          <div className="service-text">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Services;