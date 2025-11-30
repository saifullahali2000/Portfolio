import React from 'react';
import './Projects.css';

const projects = [
  {
    title: 'Nxt Trendz (E-commerce clone)',
    desc: 'Amazon/Flipkart style clone with auth, JWT, routing, product pages.',
    url: 'http://saifureactpro.ccbp.tech'
  },
  {
    title: 'Wikipedia Search App',
    desc: 'Search UI with fetch calls and responsive UI.',
    url: 'http://saifwikipedia.ccbp.tech'
  },
  {
    title: 'IPL Dashboard',
    desc: 'Team listing, routes, matches, 404 handling.',
    url: 'http://saifipldash.ccbp.tech'
  },
  {
    title: 'Content Loop (OpenAI based)',
    desc: 'Content generation tool used at workplace.',
    url: 'https://pst-content-gen.netlify.app/'
  }
];

const Projects = () => {
  return (
    <div className="container section">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map(p => (
          <div key={p.title} className="project-card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <a href={p.url} target="_blank" rel="noreferrer" className="visit">Visit</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
