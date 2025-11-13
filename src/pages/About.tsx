//  COMPONENT LAYOUTS: Static page component
//  REACT ROUTER: Page component for about route
//  TAILWIND CSS: Responsive layout and styling

import React from 'react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-800 py-12">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold mb-8 text-center dark:text-white">About This Project</h2>
        <div className="bg-gray-50 dark:bg-gray-700 p-8 rounded-lg shadow-md">
          <p className="mb-4 dark:text-gray-300">
            This project demonstrates my understanding of key React concepts including:
          </p>
          {/* 📋 LISTS: Static list showing React concepts learned */}
          <ul className="list-disc pl-6 mb-6 space-y-2 dark:text-gray-300">
            <li>Component-based architecture</li>
            <li>JSX syntax and rendering</li>
            <li>Props for passing data between components</li>
            <li>State management with useState and useReducer hooks</li>
            <li>Context API for theme switching</li>
            <li>Event handling in React</li>
            <li>Rendering lists with keys</li>
            <li>Styling with Tailwind CSS</li>
            <li>TypeScript for type safety</li>
          </ul>
          <p className="dark:text-gray-300">
            The project includes a portfolio section to showcase React skills and a 
            functional task manager that allows adding, toggling, filtering, and deleting tasks.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;