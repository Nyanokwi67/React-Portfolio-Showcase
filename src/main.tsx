//  REACT CONCEPTS: Application entry point
// React DOM rendering and strict mode

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

//  REACT DOM: Creating root and rendering App component
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode> {/*  REACT: Strict mode for development warnings */}
    <App />
  </React.StrictMode>,
)