//  COMPONENT LAYOUTS: Composing multiple components
//  REACT ROUTER: Page component for specific route
//  REACT CONCEPTS: Component composition and page structure

import React from 'react';
import Hero from '../components/Hero';
import TaskManager from '../components/TaskManager';

const Home: React.FC = () => {
  return (
    //  COMPONENT LAYOUT: Arranging components in a layout
    <div>
      <Hero /> {/*  COMPONENTS: Using Hero component */}
      <TaskManager /> {/* COMPONENTS: Using TaskManager component */}
    </div>
  );
};

export default Home;