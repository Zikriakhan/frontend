// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './components/admin/Dashboard';
import Login from './components/auth/Login'; // You might want to create this

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Default route redirects to dashboard */}
          <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
          
          {/* Admin routes */}
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/courses" element={<Dashboard defaultSection="courses" />} />
          <Route path="/admin/modules" element={<Dashboard defaultSection="modules" />} />
          <Route path="/admin/topics" element={<Dashboard defaultSection="topics" />} />
          <Route path="/admin/MCQManager" element={<Dashboard defaultSection="MCQManager" />} />
          
          {/* Auth route (optional) */}
          <Route path="/login" element={<Login />} />
          
          {/* 404 fallback */}
          <Route path="*" element={<div className="p-8 text-center">Page not found</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default Routing;