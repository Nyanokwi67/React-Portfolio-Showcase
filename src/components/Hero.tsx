//  REACT COMPONENTS: Simple functional component
//  USECONTEXT: Using theme for conditional styling
//  TAILWIND CSS: Responsive design with dark mode

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Hero: React.FC = () => {
  //  USECONTEXT: Getting current theme
  const { theme } = useTheme();

  return (
    //  TAILWIND CSS: Theme-based background and text colors
    <section className={`py-16 ${
      theme === 'light' ? 'bg-gray-50 text-gray-800' : 'bg-gray-900 text-white'
    }`}>
      <div className="container mx-auto text-center">
        {/*  JSX: Component rendering */}
        <h2 className="text-4xl font-bold mb-4">Welcome to My React Journey</h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          This project showcases everything I've learned about React so far.
        </p>
      </div>
    </section>
  );
};

export default Hero;