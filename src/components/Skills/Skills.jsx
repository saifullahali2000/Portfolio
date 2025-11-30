import React from 'react';
import './Skills.css';

const skills = [
  'HTML', 'CSS', 'Bootstrap', 'JavaScript', 'React.js',
  'Node.js', 'Express', 'Python', 'SQLite', 'MongoDB', 'Git', 'Figma'
];

const Skills = () => {
  return (
    <div className="container section">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {skills.map(s => (
          <div key={s} className="skill-pill">{s}</div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
