import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RoleplayInterface } from './components/RoleplayInterface';
import { AdminDashboard } from './components/AdminDashboard';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav>
          <a href="/">Roleplay</a>
          <a href="/admin">Admin</a>
        </nav>
        <Routes>
          <Route path="/" element={<RoleplayInterface />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

