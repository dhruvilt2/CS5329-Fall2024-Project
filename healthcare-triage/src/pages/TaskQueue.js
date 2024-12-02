// File Name: TaskQueue.js
//
// Author: H.Vaseem Ahmed, Dhruvil Thummar and Nikhil Reddy
// Date: 12/01/2024
// Project Group: 01
// 
// CS 5329.003 Fall 2024
// Instructor: Keshav Bhandari

import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import axios from 'axios';
import { Button, Modal, Box, Typography, TextField } from '@mui/material';
import './styles/background.css';
import './styles/Table.css'; // Ensure Table.css is correctly imported

/**
 * Component to display and manage the task queue in the healthcare system.
 * This component allows users to view tasks, mark tasks as completed, and view patient details.
 * It also provides a search feature to filter tasks by Patient ID or Task Type.
 * 
 * @returns {JSX.Element} - The TaskQueue component that displays tasks and provides actions.
 */
const TaskQueue = () => {
  // State to hold the list of tasks in the queue
  const [tasks, setTasks] = useState([]);
  // State to hold the filtered list of tasks based on search query
  const [filteredTasks, setFilteredTasks] = useState([]);
  // State to hold the details of the selected patient for viewing in a modal
  const [selectedPatient, setSelectedPatient] = useState(null);
  // State to hold the current search query
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch tasks from the backend when the component mounts
  useEffect(() => {
    fetchTasks();
  }, []);

  /**
   * Fetch tasks from the backend.
   * Retrieves the list of tasks and sets it to state variables.
   */
  const fetchTasks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/tasks');
      setTasks(response.data); // Set tasks state with fetched data
      setFilteredTasks(response.data); // Initialize filtered list with all tasks
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  /**
   * Handle marking a task as completed.
   * Deletes the task from the backend and updates the task list.
   * 
   * @param {string} taskId - The ID of the task to be marked as completed.
   */
  const handleCompleteTask = async (taskId) => {
    try {
      // Delete the specific task by ID from the backend
      const response = await axios.delete(`http://localhost:5000/tasks/${taskId}`);
      console.log('Task completed:', response.data.task);

      // Re-fetch tasks to update the UI with the latest list
      fetchTasks();
    } catch (error) {
      console.error('Error completing task:', error);
    }
  };

  /**
   * Handle clicking on a row to view patient details.
   * Fetches the patient details based on patient ID and opens a modal to display them.
   * 
   * @param {string} patientId - The ID of the patient to view details for.
   */
  const handleRowClick = async (patientId) => {
    try {
      const response = await axios.get('http://localhost:5000/patients');
      const patient = response.data.find((p) => p['Patient ID'] === patientId);
      setSelectedPatient(patient); // Set the selected patient state to show in modal
    } catch (error) {
      console.error('Error fetching patient details:', error);
    }
  };

  /**
   * Handle search input change and filter tasks.
   * Filters the list of tasks based on the search query.
   * 
   * @param {Object} e - The event object from the input change.
   */
  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    // Filter tasks based on ID or type matching the search query
    const filtered = tasks.filter(
      (task) =>
        task.id.toLowerCase().includes(query) || task.type.toLowerCase().includes(query)
    );
    setFilteredTasks(filtered); // Update filtered tasks state
  };

  /**
   * Handle closing the patient details modal.
   * Resets the selected patient state to null to close the modal.
   */
  const handleCloseModal = () => {
    setSelectedPatient(null); // Set selected patient to null to close the modal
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
        <h1>Task Queue</h1>

        {/* Search Bar for filtering tasks by Patient ID or Task Type */}
        <TextField
          label="Search by Patient ID or Task Type"
          variant="outlined"
          fullWidth
          value={searchQuery}
          onChange={handleSearch}
          sx={{ marginBottom: 3 }}
        />

        {/* Styled Task Queue Table */}
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Task Type</th>
                <th>Urgency Level</th>
                <th>Estimated Time</th>
                <th>Cost</th>
                <th>Arrival Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* Iterate over filtered tasks and display each in a table row */}
              {filteredTasks.map((task, index) => (
                <tr
                  key={index}
                  onClick={() => handleRowClick(task.id)} // Handle row click to view patient details
                  style={{ cursor: 'pointer' }}
                >
                  <td>{task.id}</td>
                  <td>{task.type}</td>
                  <td>{task.urgency}</td>
                  <td>{task.time} minutes</td>
                  <td>${task.cost}</td>
                  <td>{task.arrival}</td>
                  <td style={{ textAlign: 'center', padding: '8px' }}>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent row click from triggering when button is clicked
                        handleCompleteTask(task.id); // Mark task as completed
                      }}
                      sx={{ padding: '4px 16px' }} // Adjust button padding
                    >
                      Complete Task
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Patient Details Modal */}
        <Modal
          open={!!selectedPatient} // Open modal if a patient is selected
          onClose={handleCloseModal} // Close modal handler
          aria-labelledby="patient-details-title"
          aria-describedby="patient-details-description"
        >
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 400,
              bgcolor: 'background.paper',
              borderRadius: '8px',
              boxShadow: 24,
              p: 4,
            }}
          >
            {selectedPatient ? (
              <>
                <Typography id="patient-details-title" variant="h6" component="h2" gutterBottom>
                  Patient Details
                </Typography>
                <Typography id="patient-details-description" sx={{ mt: 2 }}>
                  <strong>Patient ID:</strong> {selectedPatient['Patient ID']} <br />
                  <strong>Name:</strong> {selectedPatient['Patient Name']} <br />
                  <strong>Age:</strong> {selectedPatient.Age} <br />
                  <strong>Condition:</strong> {selectedPatient['Emergency Type']} <br />
                  <strong>ESI Level:</strong> {selectedPatient['ESI Level']} <br />
                  <strong>Check-In Time:</strong> {selectedPatient['Patient Check-In Time']}
                </Typography>
                <Button
                  onClick={handleCloseModal} // Close button for the modal
                  variant="contained"
                  color="primary"
                  sx={{ mt: 3, display: 'block', ml: 'auto', mr: 'auto' }}
                >
                  Close
                </Button>
              </>
            ) : (
              <Typography>Loading...</Typography> // Display loading message if patient data is not yet available
            )}
          </Box>
        </Modal>
      </main>
    </div>
  );
};

export default TaskQueue;
