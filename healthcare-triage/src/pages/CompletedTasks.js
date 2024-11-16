import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import axios from 'axios';

const CompletedTasks = () => {
  const [completedTasks, setCompletedTasks] = useState([]);

  useEffect(() => {
    fetchCompletedTasks();
  }, []);

  const fetchCompletedTasks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/completed-tasks');
      setCompletedTasks(response.data);
    } catch (error) {
      console.error('Error fetching completed tasks:', error);
    }
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main
        style={{
          flexGrow: 1,
          padding: '20px',
          marginTop: 64,
          boxSizing: 'border-box',
        }}
      >
        <h1>Completed Tasks</h1>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Patient ID</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Task Type</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Urgency Level</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Estimated Time</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Cost</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Arrival Time</th>
            </tr>
          </thead>
          <tbody>
            {completedTasks.map((task, index) => (
              <tr key={index}>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{task.id}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{task.type}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{task.urgency}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{task.time} minutes</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>${task.cost}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{task.arrival}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default CompletedTasks;
