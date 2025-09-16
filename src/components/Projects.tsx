import React from 'react';
import './Projects.css';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Residencia Moderna San Isidro',
      category: 'Residencial',
      description: 'Casa unifamiliar de 350m² con diseño contemporáneo y espacios integrados.',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Torre Corporativa Downtown',
      category: 'Comercial',
      description: 'Edificio de oficinas de 20 pisos con certificación LEED y tecnología inteligente.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Centro Comercial Plaza Norte',
      category: 'Comercial',
      description: 'Complejo comercial de 15,000m² con espacios verdes y diseño sustentable.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Conjunto Residencial Los Jardines',
      category: 'Residencial',
      description: 'Desarrollo habitacional de 80 unidades con áreas recreativas y parques.',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <section id="proyectos" className="projects">
      <div className="container">
        <div className="section-header">
          <h2>Proyectos Destacados</h2>
          <p>Descubre algunos de nuestros trabajos más representativos</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <span className="project-category">{project.category}</span>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <button className="project-btn">Ver Detalles</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
