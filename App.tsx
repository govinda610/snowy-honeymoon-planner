import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import DestinationDetail from './pages/DestinationDetail';
import Comparison from './pages/Comparison';
import ItineraryBuilder from './pages/ItineraryBuilder';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/destination/:id" element={<DestinationDetail />} />
          <Route path="/compare" element={<Comparison />} />
          <Route path="/planner" element={<ItineraryBuilder />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;