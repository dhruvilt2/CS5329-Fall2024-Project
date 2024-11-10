// src/components/TaskTable.js
import React from 'react';

const mockTasks = [
  { id: 'P001', type: 'Emergency', urgency: 10, time: 30, cost: 1000, arrival: '2024-10-21 08:00' },
  { id: 'P002', type: 'Diagnostic Test', urgency: 3, time: 20, cost: 200, arrival: '2024-10-21 08:05' },
  { id: 'P003', type: 'Routine Check-up', urgency: 1, time: 15, cost: 100, arrival: '2024-10-21 08:10' },
  { id: 'P004', type: 'Emergency', urgency: 9, time: 25, cost: 800, arrival: '2024-10-21 08:15' },
  { id: 'P005', type: 'Treatment', urgency: 5, time: 40, cost: 500, arrival: '2024-10-21 08:20' },
];

const TaskTable = () => {
  return (
    <div>
      <h2>Task Queue</h2>
      <table>
        <thead>
          <tr>
            <th>Patient ID</th>
            <th>Task Type</th>
            <th>Urgency Level</th>
            <th>Estimated Time (min)</th>
            <th>Cost ($)</th>
            <th>Arrival Time</th>
          </tr>
        </thead>
        <tbody>
          {mockTasks.map((task, index) => (
            <tr key={index}>
              <td>{task.id}</td>
              <td>{task.type}</td>
              <td>{task.urgency}</td>
              <td>{task.time}</td>
              <td>{task.cost}</td>
              <td>{task.arrival}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskTable;
