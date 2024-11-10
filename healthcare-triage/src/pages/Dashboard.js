// src/pages/Dashboard.js
import React, { useState } from 'react';
import TaskTable from '../components/TaskTable';
import NotificationPanel from '../components/NotificationPanel';
import TaskDetailsModal from '../components/TaskDetailsModal';
import Sidebar from '../components/Sidebar';

const Dashboard = () => {
  const [selectedTask, setSelectedTask] = useState(null);

  const handleTaskClick = (task) => {
    setSelectedTask(task);
  };

  const handleCloseModal = () => {
    setSelectedTask(null);
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main
        style={{
          flexGrow: 1,
          padding: '20px',
          marginTop: 64, // Prevents overlap with the AppBar
          boxSizing: 'border-box', // Ensures padding is included in the width
        }}
      >
        <h1>Healthcare Triage Dashboard</h1>
        <NotificationPanel />
        <TaskTable onTaskClick={handleTaskClick} />
        {selectedTask && (
          <TaskDetailsModal task={selectedTask} onClose={handleCloseModal} />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
