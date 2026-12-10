import React from 'react';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  return (
    <div>
      <nav className="navbar">
          <h2>DiagnoSys</h2>
          <div className="nav-links">
            <span>Dashboard</span>
            <span>Devices</span>
            <span>Tickets</span>
            <span>Logout</span>
          </div>
      </nav>
      <Dashboard />
    </div>
  );
}

export default App;