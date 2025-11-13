//  COMPONENT LAYOUTS: Main application layout
//  REACT ROUTER: Setting up client-side routing
//  USECONTEXT: Wrapping app with ThemeProvider
//  REACT CONCEPTS: Root component composition

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import About from './pages/About';

const App: React.FC = () => {
  return (
    //  USECONTEXT: Providing theme context to entire app
    <ThemeProvider>
      {/*  REACT ROUTER: Setting up router for SPA navigation */}
      <Router>
        {/*  COMPONENT LAYOUT: Main app structure with flex column */}
        <div className="min-h-screen flex flex-col transition-colors duration-300">
          <Header /> {/*  COMPONENTS: Header shown on all pages */}
          <main className="flex-grow">
            {/*  REACT ROUTER: Defining routes for different pages */}
            <Routes>
              <Route path="/" element={<Home />} /> {/* 🧭 ROUTE: Home page */}
              <Route path="/portfolio" element={<Portfolio />} /> {/* 🧭 ROUTE: Portfolio page */}
              <Route path="/about" element={<About />} /> {/* 🧭 ROUTE: About page */}
            </Routes>
          </main>
          <Footer /> {/*  COMPONENTS: Footer shown on all pages */}
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;