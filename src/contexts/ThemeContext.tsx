//  USECONTEXT: Global state management for theme switching
//  REACT CONCEPT: Context API for sharing state across components

import React, { createContext, useContext, useState} from 'react';
import type { ReactNode } from 'react';

//  TYPES: Interface for context value
interface ThemeContextType {
  theme: string;
  toggleTheme: () => void;
}

//  USECONTEXT: Creating context with TypeScript
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

//  PROPS: Type definition for component props
interface ThemeProviderProps {
  children: ReactNode;
}

//  REACT COMPONENT: Provider component that wraps the app
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  //  USESTATE: Local state for managing theme
  const [theme, setTheme] = useState<string>('light');

  //  EVENT HANDLING: Function to toggle between themes
  const toggleTheme = (): void => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  //  USECONTEXT: Providing context value to all children
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// CUSTOM HOOKS: Custom hook for consuming theme context
export const useTheme = (): ThemeContextType => {
  //  USECONTEXT: Accessing context value
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};