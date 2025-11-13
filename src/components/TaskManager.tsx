//  USESTATE: Local state management for form input
//  EVENT HANDLING: Form submission and button clicks
//  LISTS & KEYS: Rendering dynamic lists
//  CUSTOM HOOKS: Using custom hook for task management

import React, { useState } from 'react';
import { useTaskManager } from '../hooks/useTaskManager';
import TaskItem from './TaskItem';

const TaskManager: React.FC = () => {
  //  CUSTOM HOOKS: Using our custom task manager
  const { tasks, filter, addTask, toggleTask, deleteTask, setFilter } = useTaskManager();
  
  //  USESTATE: Managing local state for form input
  const [newTask, setNewTask] = useState<string>('');

  //  EVENT HANDLING: Form submission handler
  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault(); // 🎮 EVENT: Preventing default form behavior
    addTask(newTask); // 🎮 EVENT: Calling function from custom hook
    setNewTask(''); // ⚡ USESTATE: Resetting form state
  };

  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto max-w-2xl">
        <h2 className="text-3xl font-bold mb-8 text-center dark:text-white">Task Manager</h2>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
          {/* 🎮 EVENT HANDLING: Form with onSubmit event */}
          <form onSubmit={handleSubmit} className="flex mb-4">
            <input
              type="text"
              value={newTask} // ⚡ USESTATE: Controlled component
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTask(e.target.value)} // 🎮 EVENT: Input change handler
              placeholder="Add a new task..."
              className="flex-grow p-3 border border-gray-300 dark:border-gray-600 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
            <button 
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-r-lg transition-colors"
            >
              Add
            </button>
          </form>
          
          <div className="flex space-x-4 mb-4">
            {/* 🎮 EVENT HANDLING: Filter button click events */}
            <button 
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'all' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-white'
              }`}
            >
              All
            </button>
            <button 
              onClick={() => setFilter('active')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'active' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-white'
              }`}
            >
              Active
            </button>
            <button 
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'completed' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-white'
              }`}
            >
              Completed
            </button>
          </div>
          
          <ul className="space-y-3">
            {/* 📋 LISTS & KEYS: Conditional rendering and list mapping */}
            {tasks.length > 0 ? (
              tasks.map(task => (
                <TaskItem 
                  key={task.id} // 📋 KEYS: Unique key for each list item
                  task={task}
                  onToggle={() => toggleTask(task.id)} // 🎮 EVENT: Passing callback function
                  onDelete={() => deleteTask(task.id)} // 🎮 EVENT: Passing callback function
                />
              ))
            ) : (
              <p className="text-center text-gray-500 dark:text-gray-400 py-4">No tasks found</p>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TaskManager;