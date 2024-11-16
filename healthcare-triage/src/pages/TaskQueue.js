import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import axios from 'axios';
import { Modal, Box, Typography, Button } from '@mui/material';

const TaskQueue = () => {
  const [tasks, setTasks] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/tasks');
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const handleRowClick = async (patientId) => {
    try {
      const response = await axios.get('http://localhost:5000/patients');
      const patient = response.data.find((p) => p['Patient ID'] === patientId);
      setSelectedPatient(patient);
    } catch (error) {
      console.error('Error fetching patient details:', error);
    }
  };

  const handleClose = () => {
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
        <h1>Task Queue</h1>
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
              <tr
                key={index}
                onClick={() => handleRowClick(task.id)}
                style={{ cursor: 'pointer' }}
              >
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

        {/* Patient Details Modal */}
        <Modal
          open={!!selectedPatient}
          onClose={handleClose}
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
                  onClick={handleClose}
                  variant="contained"
                  color="primary"
                  sx={{ mt: 3, display: 'block', ml: 'auto', mr: 'auto' }}
                >
                  Close
                </Button>
              </>
            ) : (
              <Typography>Loading...</Typography>
            )}
          </Box>
        </Modal>
      </main>
    </div>
  );
};

export default TaskQueue;
