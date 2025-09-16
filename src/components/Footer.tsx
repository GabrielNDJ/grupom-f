import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <h3>GRUPOM-F</h3>
              <p>Arquitectura & Servicios</p>
            </div>
            <p>
              Transformando ideas en realidades arquitectónicas con más de 15 años 
              de experiencia en el sector.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="LinkedIn">💼</a>
              <a href="#" aria-label="Twitter">🐦</a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Servicios</h4>
            <ul>
              <li><a href="#servicios">Diseño Arquitectónico</a></li>
              <li><a href="#servicios">Construcción Residencial</a></li>
              <li><a href="#servicios">Proyectos Comerciales</a></li>
              <li><a href="#servicios">Remodelaciones</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Empresa</h4>
            <ul>
              <li><a href="#nosotros">Sobre Nosotros</a></li>
              <li><a href="#proyectos">Proyectos</a></li>
              <li><a href="#contacto">Contacto</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contacto</h4>
            <div className="contact-info">
              <p>📍 Av. Principal 123, Ciudad</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>✉️ info@grupom-f.com</p>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 GRUPOM-F. Todos los derechos reservados.</p>
          <div className="footer-links">
            <a href="#">Política de Privacidad</a>
            <a href="#">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
