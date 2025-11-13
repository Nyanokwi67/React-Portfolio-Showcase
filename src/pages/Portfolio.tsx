//  COMPONENT LAYOUTS: Page-level component composition
//  REACT ROUTER: Page component for portfolio route
//  LISTS & KEYS: Data array for skills list
//  PROPS: Passing data to child component

import React from 'react';
import Skills from '../components/Skills';

//  LISTS & KEYS: Data array with unique IDs for rendering
const skillsData = [
  {
    id: 1, //  KEYS: Unique identifier for list rendering
    title: 'Components & JSX',
    description: 'Creating reusable UI components with JSX syntax.',
    icon: '⚛️'
  },
  {
    id: 2,
    title: 'State Management',
    description: 'Using useState and useReducer hooks.',
    icon: '🔄'
  },
  {
    id: 3,
    title: 'Event Handling',
    description: 'Responding to user interactions.',
    icon: '🎯'
  },
  {
    id: 4,
    title: 'Context API',
    description: 'Managing global state with Context API.',
    icon: '🌐'
  },
  {
    id: 5,
    title: 'Lists & Keys',
    description: 'Rendering dynamic lists efficiently.',
    icon: '📋'
  },
  {
    id: 6,
    title: 'Styling',
    description: 'Creating UIs with Tailwind CSS.',
    icon: '🎨'
  },
  {
    id: 7,
    title: 'TypeScript',
    description: 'Adding type safety with TypeScript.',
    icon: '📘'
  }
];

const Portfolio: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      {/*  PROPS: Passing skills data to Skills component */}
      <Skills skills={skillsData} />
    </div>
  );
};

export default Portfolio;