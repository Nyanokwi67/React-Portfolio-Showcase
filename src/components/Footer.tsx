//  REACT COMPONENTS: Simple functional component
// USECONTEXT: Using theme for conditional styling
//  TAILWIND CSS: Basic component styling

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Footer: React.FC = () => {
  //  USECONTEXT: Accessing theme for dynamic styling
  const { theme } = useTheme();

  return (
    //  TAILWIND CSS: Theme-based background and text colors
    <footer className={`p-6 mt-12 ${
      theme === 'light' ? 'bg-white text-gray-800' : 'bg-gray-800 text-white'
    }`}>
      <div className="container mx-auto text-center">
        {/*  JSX: Rendering dynamic content with JavaScript expression */}
        <p>React Portfolio Showcase &copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
};

export default Footer;