import React from 'react';
import './Experience.css';

const Experience = () => {
  return (
    <div className="container section">
      <h2 className="section-title">Experience</h2>
      <div className="exp-list">
        <div className="exp-item">
          <h3>Nxtwave Disruptive Technologies Pvt Ltd</h3>
          <p className="muted">Associate Technical Content Developer — Mar 2025 - Ongoing</p>
          <ul>
            <li>Generated MCQs, pseudocode and coding questions for HTML, CSS, JS and ReactJS.</li>
            <li>Worked on placement support and content generation using OpenAI-backed tooling (content loop).</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Experience;
