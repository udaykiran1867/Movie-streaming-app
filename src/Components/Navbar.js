import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import '../css/Navbar.css';

const Navbar = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <nav className={`navbar ${darkMode ? 'navbar-dark' : 'navbar-light'}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img 
            src="/netflix-logo.png" 
            alt="Netflix" 
            className="netflix-logo"
          />
        </Link>
        <div className="navbar-links">
          <Link to="/" className="navbar-link">Home</Link>
          <Link to="/favorites" className="navbar-link">Favorites</Link>
          <Link to="/search" className="navbar-link">Search</Link>
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
};

export default Navbar;