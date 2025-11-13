// REACT CONCEPT: TypeScript Interfaces for Type Safety
//  TYPES: Defining data structures for better development experience

export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

// 🔄 USEREDUCER: State structure for task management
export interface TaskState {
  tasks: Task[];
  filter: 'all' | 'active' | 'completed';
}

//  USEREDUCER: Action types for the reducer
export type TaskAction = 
  | { type: 'ADD_TASK'; payload: string }
  | { type: 'TOGGLE_TASK'; payload: number }
  | { type: 'DELETE_TASK'; payload: number }
  | { type: 'SET_FILTER'; payload: 'all' | 'active' | 'completed' };

//  CUSTOM HOOKS: Return type for our custom task manager hook
export interface UseTaskManagerReturn {
  tasks: Task[];
  filter: 'all' | 'active' | 'completed';
  addTask: (text: string) => void;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
  setFilter: (filter: 'all' | 'active' | 'completed') => void;
}