import React from 'react';
import { Link } from 'react-router-dom';
import ProfileCard from './ProfileCard';
import './AboutPreview.css';

const AboutPreview = () => {
  return (
    <div className="about-preview-container">
      <div className="about-preview-card">
        <ProfileCard />
      </div>
      <div className="about-preview-content">
        <h2>About Me</h2>
        <p>
          I'm a Blockchain and Tech-Finance Developer, with a strong passion for UI/UX design. I'm proficient in a variety of programming languages including JavaScript, Java, C, and C++, and have extensive experience with front-end frameworks like React.js.
        </p>
        <Link to="/about" className="learn-more-button">Learn More</Link>
      </div>
    </div>
  );
};

export default AboutPreview;
