// 🎯 COMPONENTS & PROPS: Receiving and using props
// 🎮 EVENT HANDLING: Checkbox change and button click events
// 🎨 TAILWIND CSS: Conditional styling based on state

import React from 'react';
import type { Task } from '../types/Task';

//  PROPS: Interface defining the props for this component
interface TaskItemProps {
  task: Task; //  PROPS: Task object from parent
  onToggle: () => void; // 🎮 EVENT: Callback function for toggling
  onDelete: () => void; // 🎮 EVENT: Callback function for deleting
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  return (
    <li className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700">
      <div className="flex items-center">
        {/* 🎮 EVENT HANDLING: Checkbox with onChange event */}
        <input
          type="checkbox"
          checked={task.completed} // ⚡ USESTATE: Controlled by parent state
          onChange={onToggle} // 🎮 EVENT: Calling parent's toggle function
          className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
        />
        {/*  TAILWIND CSS: Conditional text styling based on task completion */}
        <span 
          className={`ml-3 dark:text-white ${
            task.completed ? 'line-through text-gray-500' : '' // 🎨 Conditional styling
          }`}
        >
          {task.text} {/*  PROPS: Displaying task text from props */}
        </span>
      </div>
      
      {/* 🎮 EVENT HANDLING: Delete button with onClick event */}
      <button 
        onClick={onDelete} // 🎮 EVENT: Calling parent's delete function
        className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors"
      >
        Delete
      </button>
    </li>
  );
};

export default TaskItem;