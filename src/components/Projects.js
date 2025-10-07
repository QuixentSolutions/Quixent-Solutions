import React from 'react';
import { Link } from 'react-router-dom';

function Projects() {
  const projects = [
    { name: 'Rajarani-Michigan', path: '/projects/rajarani-michigan' },
    { name: 'Confirm-slot', path: '/projects/confirm-slot' },
    { name: 'Swamy Travels', path: '/projects/swamy-travels' },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2>Our Projects</h2>
        <p style={{ textAlign: 'center' }}>Click on a project name to see more details:</p>
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.name}>
              <Link to={project.path}>{project.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Projects;