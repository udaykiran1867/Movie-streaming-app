import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

function ThemeToggle() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  
  return (
    <button 
      onClick={toggleTheme} 
      className={`theme-toggle ${darkMode ? 'dark' : 'light'}`}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span className="theme-toggle-inner">
        <span className="theme-toggle-text">
          {darkMode ? 'Light' : 'Dark'}
        </span>
      </span>
    </button>
  );
}

export default ThemeToggle;