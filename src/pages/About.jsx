import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <motion.div 
      className="about-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="about-content">
        <h1 className="about-title">About Me</h1>
        <p className="about-text">
          I am a passionate and creative developer with a knack for building beautiful and functional web applications. I thrive on turning complex problems into elegant solutions. With a strong foundation in modern web technologies, I am always eager to learn and grow.
        </p>
        <div className="skills-container">
          <h2 className="skills-title">Core Skills</h2>
          <ul className="skills-list">
            <li>React & Next.js</li>
            <li>Node.js & Express</li>
            <li>TypeScript</li>
            <li>GraphQL</li>
            <li>Firebase & AWS</li>
            <li>UI/UX Design</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
