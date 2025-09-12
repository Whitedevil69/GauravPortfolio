import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Spline from '@splinetool/react-spline';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const isResumePage = location.pathname === '/resume';
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`header-container ${hasScrolled ? 'scrolled' : ''}`}>
      <div className="header-content">
        <div className="brand-name">
          <NavLink to="/" className="brand-gradient">Gaurav</NavLink>
        </div>
        <div className="hamburger-menu" onClick={toggleMenu}>
          <div className={isMenuOpen ? 'line line-1 open' : 'line line-1'}></div>
          <div className={isMenuOpen ? 'line line-2 open' : 'line line-2'}></div>
          <div className={isMenuOpen ? 'line line-3 open' : 'line line-3'}></div>
        </div>
        <nav className={`${isResumePage ? 'resume-nav' : ''} ${isMenuOpen ? 'mobile-nav' : 'desktop-nav'}`}>
          {isMenuOpen && (
            <div className="spline-background">
              <Spline scene="https://prod.spline.design/q2l0Dsg9pVNOVNun/scene.splinecode" />
            </div>
          )}
          <NavLink to="/" className={({ isActive }) => (isActive ? 'active-link' : '')} onClick={() => setIsMenuOpen(false)}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active-link' : '')} onClick={() => setIsMenuOpen(false)}>About</NavLink>
          <NavLink to="/projects" className={({ isActive }) => (isActive ? 'active-link' : '')} onClick={() => setIsMenuOpen(false)}>Projects</NavLink>
          <NavLink to="/resume" className={({ isActive }) => (isActive ? 'active-link' : '')} onClick={() => setIsMenuOpen(false)}>Resume</NavLink>
        </nav>
        <div className="header-action">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="github-button">
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
