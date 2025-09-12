import React from 'react';
import { FaTwitter, FaLinkedinIn, FaInstagram, FaGoogle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Spline from '@splinetool/react-spline';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-background">
        <Spline scene="https://prod.spline.design/ioZGrUM6EFGTHZis/scene.splinecode" />
      </div>
      <div className="footer-content">
        <div className="footer-section">
          <h2>Before you go,<br />check out these links</h2>
          <ul className="footer-nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/certificates">Certificates</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/resume">Resume</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h2>Let's work<br />together</h2>
          <p className="hr-paragraph">
            I'm passionate about crafting beautiful and intuitive user experiences. If you're looking for a dedicated developer who can bring your ideas to life, I'd love to connect.
          </p>
        </div>

        <div className="footer-section">
          <div className="social-icons">
            <a href="https://x.com/GauravChakotiya" className="social-icon"><FaTwitter /></a>
            <a href="https://www.linkedin.com/in/gaurav-chakotiya?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="social-icon"><FaLinkedinIn /></a>
            <a href="https://www.instagram.com/gauravchakotiya1?igsh=cDdlMmh0bjZ4cmtv" className="social-icon"><FaInstagram /></a>
            <a href="mailto:gchakotiya@gmail.com" className="social-icon"><FaGoogle /></a>
          </div>
          <span className="follow-us">Follow me</span>
        </div>
        
      </div>
      <div className="footer-content" style={{marginTop: '2rem'}}>
        <div className="footer-columns">
          <div className="footer-column">
            <h3>Legal</h3>
            <ul>
              <li><a href="#">Privacy policy</a></li>
              <li><a href="#">Refund policy</a></li>
              <li><a href="#">Community rules</a></li>
            </ul>
          </div>
          <div className="footer-column footer-connect">
            <a href="https://www.linkedin.com/in/gaurav-chakotiya?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="connect-me-button">Connect Me</a>
          </div>
          <div className="footer-column">
            <h3>Expertise</h3>
            <ul>
              <li><a href="#">Blockchain Developer</a></li>
              <li><a href="#">UI/UX Designer</a></li>
              <li><a href="#">Frontend Developer</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>Created with <span className="heart-emoji">💗</span> by Gaurav &copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
};

export default Footer;
