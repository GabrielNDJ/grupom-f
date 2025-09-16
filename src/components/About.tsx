import React from 'react';
import './About.css';

const About: React.FC = () => {
  return (
    <section id="nosotros" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <div className="section-header">
              <h2>Sobre GRUPOM-F</h2>
              <p>Construyendo el futuro con pasión y experiencia</p>
            </div>
            <div className="about-description">
              <p>
                Con más de 15 años de experiencia en el sector de la arquitectura y construcción, 
                GRUPOM-F se ha consolidado como una empresa líder en el desarrollo de proyectos 
                arquitectónicos innovadores y sustentables.
              </p>
              <p>
                Nuestro equipo multidisciplinario está compuesto por arquitectos, ingenieros y 
                especialistas en construcción comprometidos con la excelencia y la satisfacción 
                de nuestros clientes.
              </p>
              <p>
                Creemos en la arquitectura como una herramienta transformadora que mejora la 
                calidad de vida de las personas y contribuye al desarrollo sostenible de las 
                comunidades.
              </p>
            </div>
            <div className="about-values">
              <div className="value">
                <h4>🎯 Misión</h4>
                <p>Crear espacios arquitectónicos excepcionales que superen las expectativas de nuestros clientes.</p>
              </div>
              <div className="value">
                <h4>👁️ Visión</h4>
                <p>Ser la empresa de arquitectura más reconocida por su innovación y compromiso con la sostenibilidad.</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="team-graphic">
              <div className="team-member"></div>
              <div className="team-member"></div>
              <div className="team-member"></div>
              <div className="team-member"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
