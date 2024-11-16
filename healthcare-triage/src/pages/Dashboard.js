import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import axios from 'axios';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [averageWaitTime, setAverageWaitTime] = useState(0);
  const [totalCost, setTotalCost] = useState(0);
  const [taskDistribution, setTaskDistribution] = useState({});

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/tasks');
      const fetchedTasks = response.data;

      // Calculate metrics
      const totalWaitTime = fetchedTasks.reduce((sum, task) => sum + task.time, 0);
      const totalCost = fetchedTasks.reduce((sum, task) => sum + task.cost, 0);

      // Calculate task distribution by urgency
      const distribution = fetchedTasks.reduce((acc, task) => {
        acc[task.urgency] = (acc[task.urgency] || 0) + 1;
        return acc;
      }, {});

      setTasks(fetchedTasks);
      setAverageWaitTime((totalWaitTime / fetchedTasks.length).toFixed(2));
      setTotalCost(totalCost);
      setTaskDistribution(distribution);
    } catch (error) {
      console.error('Error fetching tasks:', error);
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
        <h1>Healthcare Triage Dashboard</h1>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div>
            <h3>Total Tasks</h3>
            <p>{tasks.length}</p>
          </div>
          <div>
            <h3>Average Wait Time</h3>
            <p>{averageWaitTime} minutes</p>
          </div>
          <div>
            <h3>Total Cost</h3>
            <p>${totalCost}</p>
          </div>
        </div>
        <h2>Task Distribution</h2>
        <div style={{ marginBottom: '20px' }}>
          {Object.keys(taskDistribution).map((urgency) => (
            <p key={urgency}>
              Urgency Level {urgency}: {taskDistribution[urgency]} tasks
            </p>
          ))}
        </div>
        {/* <h2>Task Queue</h2>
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
            {tasks.map((task, index) => (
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
        </table> */}
      </main>
    </div>
  );
};

export default Dashboard;
