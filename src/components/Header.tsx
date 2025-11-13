//  REACT COMPONENTS: Functional component creation
//  USECONTEXT: Consuming theme context
//  EVENT HANDLING: Button click events
//  TAILWIND CSS: Conditional styling based on state

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Header: React.FC = () => {
  //  USECONTEXT: Accessing theme from context
  const { theme, toggleTheme } = useTheme();

  return (
    //  TAILWIND CSS: Dynamic classes based on theme state
    <header className={`p-4 shadow-md ${
      theme === 'light' ? 'bg-white text-gray-800' : 'bg-gray-800 text-white'
    }`}>
      <div className="container mx-auto flex justify-between items-center">
        {/*  JSX: Rendering HTML-like syntax in JavaScript */}
        <h1 className="text-2xl font-bold">React Portfolio Showcase</h1>
        
        {/*  EVENT HANDLING: onClick event for theme toggle */}
        <button 
          onClick={toggleTheme} // 🎮 EVENT: Click handler
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
        >
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    </header>
  );
};

export default Header;