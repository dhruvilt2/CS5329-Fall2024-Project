// File Name: Patients.js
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
import { Modal, Box, Typography, Button, TextField } from '@mui/material';
import './styles/background.css';
import './styles/Table.css';

/**
 * Component to display a list of patients and provide detailed information for each.
 * Allows searching for patients by ID or name, and displays detailed information in a modal.
 * 
 * @returns {JSX.Element} - The Patients list and patient details modal.
 */
const Patients = () => {
  // State to hold the list of all patients
  const [patients, setPatients] = useState([]);
  // State to hold the list of filtered patients based on search query
  const [filteredPatients, setFilteredPatients] = useState([]);
  // State to hold the currently selected patient for viewing details
  const [selectedPatient, setSelectedPatient] = useState(null);
  // State to hold the current search query
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch patients when the component mounts
  useEffect(() => {
    fetchPatients();
  }, []);

  /**
   * Fetch patients from the backend.
   * Retrieves the patient data and sets it to state variables.
   */
  const fetchPatients = async () => {
    try {
      const response = await axios.get('http://localhost:5000/patients');
      setPatients(response.data); // Set the patients state with fetched data
      setFilteredPatients(response.data); // Initialize filtered list with all patients
    } catch (error) {
      console.error('Error fetching patients:', error);
    }
  };

  /**
   * Handle search input change and filter patients.
   * Filters the list of patients based on the search query.
   * 
   * @param {Object} e - The event object from the input change.
   */
  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    // Filter patients based on ID or name matching the search query
    const filtered = patients.filter(
      (patient) =>
        patient['Patient ID'].toLowerCase().includes(query) ||
        patient['Patient Name'].toLowerCase().includes(query)
    );
    setFilteredPatients(filtered); // Update filtered patients state
  };

  /**
   * Handle viewing details for a specific patient.
   * Sets the selected patient to display their details in a modal.
   * 
   * @param {Object} patient - The patient object to view details for.
   */
  const handleViewDetails = (patient) => {
    setSelectedPatient(patient); // Set the selected patient state to show in modal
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
        <h1>Patients</h1>

        {/* Search Bar for filtering patients by ID or name */}
        <TextField
          label="Search by Patient ID or Name"
          variant="outlined"
          fullWidth
          value={searchQuery}
          onChange={handleSearch}
          sx={{ marginBottom: 3 }}
        />

        {/* Patients Table */}
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* Iterate over filtered patients and display each in a table row */}
              {filteredPatients.map((patient, index) => (
                <tr key={index}>
                  <td>{patient['Patient ID']}</td>
                  <td>{patient['Patient Name']}</td>
                  <td>{patient.Age}</td>
                  <td>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => handleViewDetails(patient)}
                    >
                      View All Patient Details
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
                  Full Patient Details
                </Typography>
                <Box
                  sx={{
                    maxHeight: 300, // Limit the height of the scrollable area
                    overflowY: 'auto', // Add vertical scrolling to the box
                    marginTop: 2,
                    paddingRight: 1,
                  }}
                >
                  {/* Iterate over each key-value pair of the patient details and display */}
                  {Object.entries(selectedPatient).map(([key, value]) => (
                    <Typography key={key} sx={{ marginBottom: 1 }}>
                      <strong>{key}:</strong> {value}
                    </Typography>
                  ))}
                </Box>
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
              <Typography>Loading...</Typography> // Display loading if patient data is not available yet
            )}
          </Box>
        </Modal>
      </main>
    </div>
  );
};

export default Patients;
