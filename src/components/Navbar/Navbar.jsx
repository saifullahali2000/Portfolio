import React from 'react';
import './Navbar.css';

const Navbar = () => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="site-nav">
      <div className="nav-inner container">
        <div className="brand">Saifullah J</div>
        <ul className="nav-links">
          {navItems.map(n => (
            <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
