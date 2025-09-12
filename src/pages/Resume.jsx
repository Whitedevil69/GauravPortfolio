import React, { useEffect } from 'react';
import Spline from '@splinetool/react-spline';
import './Resume.css'; // Import the new CSS file

const Resume = () => {
  useEffect(() => {
    document.body.style.overflowY = 'hidden';
    return () => {
      document.body.style.overflowY = 'auto';
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden' }}>
      <div style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none'}}>
        <Spline scene="https://prod.spline.design/AnzM36BqSiIUEiE1/scene.splinecode" />
      </div>
      <a 
        href="/resume.pdf" 
        download="Gaurav-Resume.pdf"
        className="resume-download-btn" // Use the new CSS class
      >
        Download Resume
      </a>
    </div>
  );
};

export default Resume;
