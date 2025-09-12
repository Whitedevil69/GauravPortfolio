
import React from 'react';
import { NavLink } from 'react-router-dom';
import LazySpline from '../components/LazySpline'; // UPDATED IMPORT
import Hero from '../components/Hero';
import ProfileCard from '../components/ProfileCard';
import ScrambledText from '../components/ScrambledText';
import { TypeAnimation } from 'react-type-animation';
import MagicBento from '../components/MagicBento';
import ProjectCard from '../components/ProjectCard';
import profileImage from '../assets/profile.png';
import './Pages.css';
import './Projects.css';

const handleSplineLoad = (_spline) => {
  const removeWatermark = () => {
    const watermark = document.querySelector("a[href*='spline.design']");
    if (watermark) {
      watermark.remove();
      return true;
    }
    return false;
  };

  if (removeWatermark()) {
    return;
  }

  const observer = new MutationObserver((mutations, obs) => {
    if (removeWatermark()) {
      obs.disconnect();
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
};

const Home = () => {
  return (
    <main>
      <div className="home-hero-section">
        <LazySpline scene="https://prod.spline.design/PLeJjw53d8YPWuvO/scene.splinecode" onLoad={handleSplineLoad} />
        <Hero />
      </div>
      <div className="home-about-section">
        <div className="spline-background-about">
          <LazySpline scene="https://prod.spline.design/26rapSay5PMQ0A0R/scene.splinecode" onLoad={handleSplineLoad} />
        </div>
        <div className="home-about-content">
            <div className="home-about-flex">
              <div className="home-about-profile">
                <ProfileCard
                  name="Gaurav Chakotiya"
                  title="Blockchain Developer"
                  handle="gauravdev"
                  status="Online"
                  contactText="Contact Me"
                  avatarUrl={profileImage}
                  miniAvatarUrl={profileImage}
                  onContactClick={() => alert('Contact clicked')}
                />
              </div>
              <div className="home-about-text">
                <h2 className="brand-gradient home-about-title">About Me</h2>
                <h3 className="home-about-subtitle">
                  <span style={{ color: 'white' }}>I'm Gaurav,</span>
                  <TypeAnimation
                    sequence={[
                      'a Blockchain and Tech-Finance Developer',
                      1500,
                      'a passionate UI/UX designer',
                      1500,
                      'a progammer who loves to build cool things!',
                      1500,
                    ]}
                    wrapper="span"
                    speed={50}
                    style={{ display: 'inline-block', paddingLeft: '8px', color: '#D3005A' }}
                    repeat={Infinity}
                  />
                </h3>
                <ScrambledText
                  className="scrambled-text-demo"
                  radius={100}
                  duration={1.2}
                  speed={0.5}
                  scrambleChars={".:"}
                >
                  I'm a Blockchain and Tech-Finance Developer, with a strong passion for UI/UX design. I'm proficient in a variety of programming languages including JavaScript, Java, C, and C++, and have extensive experience with front-end frameworks like React.js. My main area of expertise lies in developing innovative solutions in the blockchain and tech-finance sectors.
                </ScrambledText>
                <div className="learn-more-button-container">
                  <NavLink to="/about" className="learn-more-button">Learn More</NavLink>
                </div>
              </div>
            </div>
        </div>
      </div>
      <div className="home-projects-section">
          <div className="spline-container">
            <LazySpline scene="https://prod.spline.design/ImNEsFPXvHr-0h05/scene.splinecode" onLoad={handleSplineLoad} />
          </div>
          <div className="projects-overlay">
            <div className="project-info-box top-left">
              <ProjectCard title="Blockchain Project" />
            </div>

            <div className="project-info-box bottom-left">
              <ProjectCard title="UI/UX Project" />
            </div>

            <div className="vision-text">
                CHANGING MY VISION INTO REALITY
            </div>

            <div className="project-info-box top-right">
              <ProjectCard title="Full Stack Project" />
            </div>

             <div className="project-info-box bottom-right">
              <ProjectCard title="DBMS Project" />
            </div>

          </div>
      </div>
      <div className="home-bento-section">
        <div className="spline-background-bento">
          <LazySpline scene="https://prod.spline.design/nov6dG0Zxh4WUbDW/scene.splinecode" onLoad={handleSplineLoad} />
        </div>
        <div className="home-bento-content">
          <div style={{ width: '100%' }}>
            <MagicBento
              textAutoHide={true}
              enableStars={true}
              enableSpotlight={true}
              enableBorderGlow={true}
              enableTilt={true}
              enableMagnetism={true}
              clickEffect={true}
              spotlightRadius={300}
              particleCount={12}
              glowColor="132, 0, 255"
            />
          </div>
        </div>
      </div>
      <footer className="home-footer">
      </footer>
    </main>
  );
};

const Projects = () => {
  return (
    <main className="projects-container">
      <div className="spline-container">
        <LazySpline scene="https://prod.spline.design/ImNEsFPXvHr-0h05/scene.splinecode" onLoad={handleSplineLoad} />
      </div>
      <div className="projects-overlay">
        <div className="project-info-box top-left">
          <ProjectCard title="Blockchain Project" />
        </div>

        <div className="project-info-box bottom-left">
          <ProjectCard title="UI/UX Project" />
        </div>

        <div className="vision-text">
            CHANGING MY VISION INTO REALITY
        </div>

        <div className="project-info-box top-right">
          <ProjectCard title="Full Stack Project" />
        </div>

         <div className="project-info-box bottom-right">
          <ProjectCard title="DBMS Project" />
        </div>

      </div>
    </main>
  );
};

const About = () => {
  return (
    <div className="about-page-container">
      <div style={{
        position: 'absolute',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        zIndex: -1
      }}>
        <LazySpline scene="https://prod.spline.design/26rapSay5PMQ0A0R/scene.splinecode" onLoad={handleSplineLoad} />
      </div>
      <div className="about-page-flex">
        <div className="about-page-profile">
          <ProfileCard
            name="Gaurav Chakotiya"
            title="Blockchain Developer"
            handle="gauravdev"
            status="Online"
            contactText="Contact Me"
            avatarUrl={profileImage}
            miniAvatarUrl={profileImage}
            onContactClick={() => alert('Contact clicked')}
          />
        </div>
        <div className="about-page-text">
          <h2 className="brand-gradient about-page-title">About Me</h2>
          <h3 className="about-page-subtitle">
            <span style={{ color: 'white' }}>I'm Gaurav,</span>
            <TypeAnimation
              sequence={[
                'a Blockchain and Tech-Finance Developer',
                1500,
                'a passionate UI/UX designer',
                1500,
                'a progammer who loves to build cool things!',
                1500,
              ]}
              wrapper="span"
              speed={50}
              style={{ display: 'inline-block', paddingLeft: '8px', color: '#D3005A' }}
              repeat={Infinity}
            />
          </h3>
          <ScrambledText
            className="scrambled-text-demo"
            radius={100}
            duration={1.2}
            speed={0.5}
            scrambleChars={".:"}
          >
            I'm a Blockchain and Tech-Finance Developer, with a strong passion for UI/UX design. I'm proficient in a variety of programming languages including JavaScript, Java, C, and C++, and have extensive experience with front-end frameworks like React.js. My main area of expertise lies in developing innovative solutions in the.blockchain and tech-finance sectors.
          </ScrambledText>
          <p className="about-page-paragraph">
            Beyond my technical skills, I am a creative problem-solver who enjoys collaborating with teams to build impactful products. I'm always eager to learn new technologies and take on new challenges. In my free time, I enjoy exploring the latest trends in design and technology, contributing to open-source projects, and mentoring aspiring developers. I believe in the power of technology to create positive change and I am excited to be a part of this ever-evolving industry.
          </p>
        </div>
      </div>
    </div>
  );
};

export { Home, About, Projects };
