// File Name: TaskDetailsModal.js
//
// Author: H.Vaseem Ahmed, Dhruvil Thummar and Nikhil Reddy
// Date: 12/01/2024
// Project Group: 01
// 
// CS 5329.003 Fall 2024
// Instructor: Keshav Bhandari

import React, { useEffect, useState } from 'react';
import axios from 'axios';

/**
 * TaskTable Component
 * Displays a table of tasks in the healthcare triage system.
 * It fetches task data from the backend and displays information such as Patient ID, Task Type, Urgency Level, Estimated Time, Cost, and Arrival Time.
 * 
 * @returns {JSX.Element} - The rendered TaskTable component.
 */
const TaskTable = () => {
  // State to hold the list of tasks
  const [tasks, setTasks] = useState([]);

  // Fetch tasks from the backend when the component mounts
  useEffect(() => {
    fetchTasks();
  }, []);

  /**
   * Fetch tasks from the backend.
   * Sends a GET request to retrieve the list of tasks and updates the tasks state.
   */
  const fetchTasks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/tasks'); // GET request to the backend to fetch tasks
      setTasks(response.data); // Update the state with the fetched tasks
    } catch (error) {
      console.error('Error fetching tasks:', error); // Log an error message if the request fails
    }
  };

  return (
    <div>
      <h2>Task Queue</h2>
      {/* Table to display task details */}
      <table>
        <thead>
          <tr>
            <th>Patient ID</th>
            <th>Task Type</th>
            <th>Urgency Level</th>
            <th>Estimated Time</th>
            <th>Cost</th>
            <th>Arrival Time</th>
          </tr>
        </thead>
        <tbody>
          {/* Iterate over tasks and render each as a table row */}
          {tasks.map((task, index) => (
            <tr key={index}>
              <td>{task.id}</td>
              <td>{task.type}</td>
              <td>{task.urgency}</td>
              <td>{task.time} minutes</td>
              <td>${task.cost}</td>
              <td>{task.arrival}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskTable;
