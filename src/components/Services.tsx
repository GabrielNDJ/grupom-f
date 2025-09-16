import React from 'react';
import './Services.css';

const Services: React.FC = () => {
  const services = [
    {
      icon: '🏗️',
      title: 'Diseño Arquitectónico',
      description: 'Creamos diseños innovadores y funcionales que reflejan la visión de nuestros clientes y se adaptan al entorno.'
    },
    {
      icon: '🏠',
      title: 'Construcción Residencial',
      description: 'Construcción de viviendas unifamiliares y multifamiliares con los más altos estándares de calidad.'
    },
    {
      icon: '🏢',
      title: 'Proyectos Comerciales',
      description: 'Desarrollo de espacios comerciales, oficinas y edificios corporativos que impulsan el crecimiento empresarial.'
    },
    {
      icon: '🔧',
      title: 'Remodelaciones',
      description: 'Transformamos espacios existentes con renovaciones integrales que maximizan funcionalidad y estética.'
    },
    {
      icon: '📐',
      title: 'Consultoría Técnica',
      description: 'Asesoramiento especializado en normativas, permisos y optimización de proyectos arquitectónicos.'
    },
    {
      icon: '🌱',
      title: 'Arquitectura Sostenible',
      description: 'Diseños eco-eficientes que integran tecnologías verdes y materiales sustentables.'
    }
  ];

  return (
    <section id="servicios" className="services">
      <div className="container">
        <div className="section-header">
          <h2>Nuestros Servicios</h2>
          <p>Ofrecemos soluciones integrales en arquitectura y construcción</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
