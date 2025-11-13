//  COMPONENTS & PROPS: Receiving and using props
//  LISTS & KEYS: Rendering dynamic lists with unique keys
//  REACT CONCEPTS: Component composition and reusability

import React from 'react';
import SkillCard from './SkillCard';

// TYPES: Interface for Skill object
interface Skill {
  id: number;
  title: string;
  description: string;
  icon: string;
}

// PROPS: Defining the props interface for this component
interface SkillsProps {
  skills: Skill[]; //  LISTS: Array of skills to render
}

const Skills: React.FC<SkillsProps> = ({ skills }) => {
  return (
    <section className="py-12 bg-white dark:bg-gray-800">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center dark:text-white">React Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/*  LISTS & KEYS: Mapping through array and rendering components */}
          {skills.map(skill => (
            <SkillCard 
              key={skill.id} // 📋 KEYS: Unique key for each list item
              title={skill.title} // PROPS: Passing data to child component
              description={skill.description} // 🎯 PROPS: Passing data
              icon={skill.icon} //  PROPS: Passing data
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;