import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Diseñamos Espacios Extraordinarios</h1>
          <p>
            En GRUPOM-F transformamos ideas en realidades arquitectónicas. 
            Especializados en diseño arquitectónico, construcción y servicios integrales 
            para crear espacios que inspiran y perduran.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Ver Proyectos</button>
            <button className="btn-secondary">Contactar</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="architecture-graphic">
            <div className="building-outline">
              <div className="building-layer"></div>
              <div className="building-layer"></div>
              <div className="building-layer"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-stats">
        <div className="stat">
          <h3>50+</h3>
          <p>Proyectos Completados</p>
        </div>
        <div className="stat">
          <h3>15+</h3>
          <p>Años de Experiencia</p>
        </div>
        <div className="stat">
          <h3>100%</h3>
          <p>Clientes Satisfechos</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
