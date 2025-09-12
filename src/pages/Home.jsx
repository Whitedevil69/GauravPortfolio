import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Home.css';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.5 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <motion.div 
      className="home-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      
      <div className="content">
        <motion.h1 className="title" variants={itemVariants}>
          GAURAV<span className="subtitle">.DEV</span>
        </motion.h1>
        <motion.p className="tagline" variants={itemVariants}>
          Creative Technologist & Digital Craftsman
        </motion.p>
        <motion.div variants={itemVariants} className="navigation-links">
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/projects" className="nav-link">Projects</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Home;
