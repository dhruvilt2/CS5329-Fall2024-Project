// File Name: AddPatients.js
//
// Author: H.Vaseem Ahmed, Dhruvil Thummar and Nikhil Reddy
// Date: 12/01/2024
// Project Group: 01
// 
// CS 5329.003 Fall 2024
// Instructor: Keshav Bhandari

import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { Box, TextField, Button, Typography, Grid, Paper } from '@mui/material';
import axios from 'axios';

/**
 * Component for adding a new patient to the system.
 * This component includes a form to input patient details and submit them to the backend.
 * 
 * @returns {JSX.Element} - The form for adding a new patient.
 */
const AddPatient = () => {
  // State to hold form data for patient details
  const [formData, setFormData] = useState({
    'Patient ID': '',
    'Patient Name': '',
    Sex: '',
    'Emergency Type': '',
    'ESI Level': '',
    'Heart Rate': '',
    'Blood Pressure': '',
    'Respiratory Rate': '',
    'Oxygen Levels (%)': '',
    'Consciousness Score (GCS)': '',
    'Signs of Distress': '',
    'Signs of Bleeding/Shock': '',
    'Potential for Deterioration': '',
    Phone: '',
    'Marital Status': '',
    Address: '',
    Children: '',
    Spouse: '',
    'Insurance Status': '',
    'Insurance Provider': '',
    Smoker: '',
    'Non-Alcoholic': '',
    'Pain Level (1-10)': '',
    'Mobility Status': '',
    'Cognitive State': '',
    Age: '',
    'Temperature (°F)': '',
    'Recent Hospital Visits (Past 6 Months)': '',
    'Patient Check-In Time': '',
    'Insurance Category': '',
  });

  const [responseMessage, setResponseMessage] = useState(''); // State to hold response message after submission

  /**
   * Handle input changes in the form.
   * Updates the formData state with the new value.
   * 
   * @param {Object} e - The event object from the input change.
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  /**
   * Handle form submission.
   * Sends the patient data to the backend to add a new patient.
   * 
   * @param {Object} e - The event object from the form submission.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/add-patient', formData);
      setResponseMessage(response.data.message);
      // Reset form fields after successful submission
      setFormData({
        'Patient ID': '',
        'Patient Name': '',
        Sex: '',
        'Emergency Type': '',
        'ESI Level': '',
        'Heart Rate': '',
        'Blood Pressure': '',
        'Respiratory Rate': '',
        'Oxygen Levels (%)': '',
        'Consciousness Score (GCS)': '',
        'Signs of Distress': '',
        'Signs of Bleeding/Shock': '',
        'Potential for Deterioration': '',
        Phone: '',
        'Marital Status': '',
        Address: '',
        Children: '',
        Spouse: '',
        'Insurance Status': '',
        'Insurance Provider': '',
        Smoker: '',
        'Non-Alcoholic': '',
        'Pain Level (1-10)': '',
        'Mobility Status': '',
        'Cognitive State': '',
        Age: '',
        'Temperature (°F)': '',
        'Recent Hospital Visits (Past 6 Months)': '',
        'Patient Check-In Time': '',
        'Insurance Category': '',
      });
    } catch (error) {
      console.error('Error adding patient:', error);
      setResponseMessage('Failed to add patient.');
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
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          backgroundColor: '#f9f9f9',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            padding: '30px',
            maxWidth: '800px',
            width: '100%',
            borderRadius: '8px',
            backgroundColor: 'white',
          }}
        >
          <Typography variant="h4" align="center" gutterBottom>
            Add New Patient
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              mt: 2,
            }}
          >
            <Grid container spacing={2}>
              {/* Generate a text field for each patient attribute */}
              {Object.keys(formData).map((key) => (
                <Grid item xs={12} sm={6} key={key}>
                  <TextField
                    label={key}
                    name={key}
                    value={formData[key]}
                    onChange={handleInputChange}
                    variant="outlined"
                    fullWidth
                  />
                </Grid>
              ))}
            </Grid>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{
                mt: 3,
                display: 'block',
                ml: 'auto',
                mr: 'auto',
                width: '150px',
              }}
            >
              Add Patient
            </Button>
          </Box>
          {responseMessage && (
            <Typography variant="body1" align="center" color="green" sx={{ mt: 2 }}>
              {responseMessage}
            </Typography>
          )}
        </Paper>
      </main>
    </div>
  );
};

export default AddPatient;