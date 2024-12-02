// File Name: App.js
//
// Author: H.Vaseem Ahmed, Dhruvil Thummar and Nikhil Reddy
// Date: 12/01/2024
// Project Group: 01
// 
// CS 5329.003 Fall 2024
// Instructor: Keshav Bhandari

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import TaskQueue from './pages/TaskQueue';
import Patients from './pages/Patients';
import CompletedTasks from './pages/CompletedTasks';
import AddPatient from './pages/AddPatients';

/**
 * Main application component.
 * Sets up routing for different pages in the application using React Router.
 * 
 * @returns {JSX.Element} - The router with different page components.
 */
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/task-queue" element={<TaskQueue />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/completed-tasks" element={<CompletedTasks />} /> 
        <Route path="/add-patient" element={<AddPatient />} /> 
      </Routes>
    </Router>
  );
}

export default App;