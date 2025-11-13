// 🔄 USEREDUCER: Complex state management with useReducer
// 🎯 CUSTOM HOOKS: Creating reusable custom hook
// 🎯 REACT CONCEPT: State management for task operations

import { useReducer } from 'react';
import type { TaskState, TaskAction, UseTaskManagerReturn } from '../types/Task';

// 🔄 USEREDUCER: Reducer function for state updates
const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
  // 🎯 REACT CONCEPT: Handling different action types
  switch (action.type) {
    case 'ADD_TASK':
      const newTask = {
        id: Date.now(),
        text: action.payload,
        completed: false
      };
      return {
        ...state,
        tasks: [...state.tasks, newTask] // 📋 LISTS: Adding to array
      };
    
    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>  // 📋 LISTS: Mapping with transformation
          task.id === action.payload 
            ? { ...task, completed: !task.completed } // 🎮 EVENT: Toggling state
            : task
        )
      };
    
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload) // 📋 LISTS: Filtering array
      };
    
    case 'SET_FILTER':
      return {
        ...state,
        filter: action.payload
      };
    
    default:
      return state;
  }
};

//  CUSTOM HOOKS: Main hook function
export const useTaskManager = (): UseTaskManagerReturn => {
  // ⚡ USESTATE (via useReducer): Initial state for tasks
  const initialState: TaskState = {
    tasks: [
      { id: 1, text: 'Learn React basics', completed: true },
      { id: 2, text: 'Practice with components and props', completed: true },
      { id: 3, text: 'Build a project with all concepts', completed: false }
    ],
    filter: 'all'
  };
  
  //  USEREDUCER: Using reducer for complex state logic
  const [state, dispatch] = useReducer(taskReducer, initialState);
  
  // EVENT HANDLING: Function to add new task
  const addTask = (text: string): void => {
    if (text.trim() !== '') {
      dispatch({ type: 'ADD_TASK', payload: text });
    }
  };
  
  //  EVENT HANDLING: Function to toggle task completion
  const toggleTask = (id: number): void => {
    dispatch({ type: 'TOGGLE_TASK', payload: id });
  };
  
  //  EVENT HANDLING: Function to delete task
  const deleteTask = (id: number): void => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };
  
  //  EVENT HANDLING: Function to set filter
  const setFilter = (filter: 'all' | 'active' | 'completed'): void => {
    dispatch({ type: 'SET_FILTER', payload: filter });
  };
  
  //  LISTS: Filtering tasks based on current filter
  const filteredTasks = state.tasks.filter(task => {
    if (state.filter === 'completed') return task.completed;
    if (state.filter === 'active') return !task.completed;
    return true;
  });
  
  //  CUSTOM HOOKS: Returning state and functions for components to use
  return {
    tasks: filteredTasks,
    filter: state.filter,
    addTask,
    toggleTask,
    deleteTask,
    setFilter
  };
};