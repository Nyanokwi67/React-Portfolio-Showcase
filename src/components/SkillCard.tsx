//  COMPONENTS & PROPS: Receiving and using props
//  TAILWIND CSS: Styling components with utility classes
//  REACT CONCEPTS: Reusable component design

import React from 'react';

//  PROPS: Type definition for component props
interface SkillCardProps {
  title: string;
  description: string;
  icon: string;
}

//  REACT COMPONENT: Functional component receiving props
const SkillCard: React.FC<SkillCardProps> = ({ title, description, icon }) => {
  return (
    //  TAILWIND CSS: Card styling with hover effects and dark mode
    <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-600">
      <div className="text-4xl mb-4">{icon}</div>
      {/*  PROPS: Using passed props in the component */}
      <h3 className="text-xl font-semibold mb-2 dark:text-white">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </div>
  );
};

export default SkillCard;