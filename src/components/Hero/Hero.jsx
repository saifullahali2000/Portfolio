import React from 'react';
import './Hero.css';
import { FaLinkedin, FaGithub, FaPhone } from 'react-icons/fa';

const Hero = () => {
  return (
    <div className="hero container">
      <img 
        className="hero-img"
        src="https://i.ibb.co/jPrcZxgb/profile.png"
        alt="Saifullah"
      />
      <div className="hero-grid">
        <div className="hero-left">
          <h1 className="hi">Hi, I'm <span className="name">Saifullah J</span></h1>
          <p className="role">Frontend Developer | Career-transform: Chemistry → Tech | UI/UX (Figma)</p>

          <div className="hero-actions">
            <a className="btn-outline" href="https://www.linkedin.com/in/saifullah-j" target="_blank" rel="noreferrer">
              <FaLinkedin /> LinkedIn
            </a>
            <a className="btn-outline" href="https://github.com/saifullahali2000" target="_blank" rel="noreferrer">
              <FaGithub /> GitHub
            </a>
            <a className="btn-solid" href="tel:9025988560">
              <FaPhone /> Call
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="card bio-card">
            <h3>Quick Facts</h3>
            <ul>
              <li>Location: Krishnagiri, TN</li>
              <li>Works at: Nxtwave (Content Dev)</li>
              <li>UI/UX: Figma</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
