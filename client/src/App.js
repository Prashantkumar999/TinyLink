import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Stats from './components/Stats';
import Redirect from './components/Redirect';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/code/:code" element={<Stats />} />
          <Route path="/:code" element={<Redirect />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

