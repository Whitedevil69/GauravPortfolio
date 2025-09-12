import React from 'react';
import './ProjectCard.css';

const ProjectCard = ({ title }) => {
  return (
    <div className="project-card">
      <div className="card-content">
        <h3>{title}</h3>
      </div>
    </div>
  );
};

export default ProjectCard;
