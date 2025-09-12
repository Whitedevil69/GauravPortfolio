import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import './Hero.css';

const Hero = () => {
  return (
    <div className="hero-container">
      <div className="hero-text">
        <span className="intro-text">Hello, my name is</span>
        <h1>Gaurav Chakotiya</h1>
        <TypeAnimation
          sequence={[
            "And I'm a Frontend Developer",
            1500,
            "And I'm a UI/UX Designer",
            1500,
            "And I'm a Tech Enthusiast",
            1500,
            "And I'm a Blockchain Developer",
            1500,
          ]}
          wrapper="span"
          speed={50}
          className="description-text"
          repeat={Infinity}
        />
      </div>
    </div>
  );
};

export default Hero;
