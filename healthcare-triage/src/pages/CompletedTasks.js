// File Name: CompletedTasks.js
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
import './styles/Table.css';

/**
 * Component to display the list of completed tasks.
 * Allows searching for tasks by Patient ID or Task Type, and displays detailed patient information in a modal.
 * 
 * @returns {JSX.Element} - The completed tasks list and patient details modal.
 */
const CompletedTasks = () => {
  // State to hold the list of completed tasks
  const [completedTasks, setCompletedTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]); // State to hold filtered tasks based on search query
  const [selectedPatient, setSelectedPatient] = useState(null); // State to hold selected patient details
  const [searchQuery, setSearchQuery] = useState(''); // State to hold search query value

  useEffect(() => {
    fetchCompletedTasks();
  }, []);

  /**
   * Fetch completed tasks from the backend.
   */
  const fetchCompletedTasks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/completed-tasks');
      setCompletedTasks(response.data);
      setFilteredTasks(response.data); // Initialize filtered list
    } catch (error) {
      console.error('Error fetching completed tasks:', error);
    }
  };

  /**
   * Fetch patient details based on patient ID.
   * 
   * @param {string} patientId - The ID of the patient to fetch details for.
   */
  const fetchPatientDetails = async (patientId) => {
    try {
      const response = await axios.get('http://localhost:5000/patients');
      const patient = response.data.find((p) => p['Patient ID'] === patientId);
      setSelectedPatient({
        'Patient ID': patient['Patient ID'],
        'Patient Name': patient['Patient Name'],
        Age: patient.Age,
        Condition: patient['Emergency Type'],
        'ESI Level': patient['ESI Level'],
        'Check-In Time': patient['Patient Check-In Time'],
      });
    } catch (error) {
      console.error('Error fetching patient details:', error);
    }
  };

  /**
   * Handle row click to fetch and display patient details in a modal.
   * 
   * @param {string} patientId - The ID of the patient to display details for.
   */
  const handleRowClick = (patientId) => {
    fetchPatientDetails(patientId);
  };

  /**
   * Handle search input change and filter tasks.
   * 
   * @param {Object} e - The event object from the input change.
   */
  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    const filtered = completedTasks.filter(
      (task) =>
        task.id.toLowerCase().includes(query) || task.type.toLowerCase().includes(query)
    );
    setFilteredTasks(filtered);
  };

  /**
   * Handle closing the patient details modal.
   */
  const handleCloseModal = () => {
    setSelectedPatient(null);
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

        {/* Search Bar */}
        <TextField
          label="Search by Patient ID or Task Type"
          variant="outlined"
          fullWidth
          value={searchQuery}
          onChange={handleSearch}
          sx={{ marginBottom: 3 }}
        />

        {/* Styled Completed Tasks Table */}
        <table className="styled-table">
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>Task Type</th>
              <th>Urgency</th>
              <th>Cost</th>
              <th>Completion Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.map((task) => (
              <tr key={task.id} onClick={() => handleRowClick(task.id)}>
                <td>{task.id}</td>
                <td>{task.type}</td>
                <td>{task.urgency}</td>
                <td>{task.cost}</td>
                <td>{task.time}</td>
                <td>
                  <Button variant="contained" color="primary" onClick={() => handleRowClick(task.id)}>
                    View Details
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Patient Details Modal */}
        <Modal open={Boolean(selectedPatient)} onClose={handleCloseModal}>
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 400,
              bgcolor: 'background.paper',
              boxShadow: 24,
              p: 4,
              borderRadius: 2,
            }}
          >
            {selectedPatient && (
              <div>
                <Typography variant="h6">Patient Details</Typography>
                <Typography>ID: {selectedPatient['Patient ID']}</Typography>
                <Typography>Name: {selectedPatient['Patient Name']}</Typography>
                <Typography>Age: {selectedPatient.Age}</Typography>
                <Typography>Condition: {selectedPatient.Condition}</Typography>
                <Typography>ESI Level: {selectedPatient['ESI Level']}</Typography>
                <Typography>Check-In Time: {selectedPatient['Check-In Time']}</Typography>
              </div>
            )}
          </Box>
        </Modal>
      </main>
    </div>
  );
};

export default CompletedTasks;
