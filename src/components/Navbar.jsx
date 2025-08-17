import React from 'react';
import './Navbar.css';

const Navbar = ({ currentSection, onNavigate }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>ML Learning Hub</h1>
        </div>
        <ul className="navbar-nav">
          <li className="nav-item">
            <button 
              className={`nav-link ${currentSection === 'landing' ? 'active' : ''}`}
              onClick={() => onNavigate('landing')}
            >
              Home
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${currentSection === 'concepts' ? 'active' : ''}`}
              onClick={() => onNavigate('concepts')}
            >
              ML Concepts
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${currentSection === 'algorithms' ? 'active' : ''}`}
              onClick={() => onNavigate('algorithms')}
            >
              Algorithms
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
