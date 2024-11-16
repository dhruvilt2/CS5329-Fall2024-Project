import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import axios from 'axios';

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    const response = await axios.get('http://localhost:5000/patients');
    setPatients(response.data);
  };

  const filteredPatients = patients.filter((patient) =>
    patient['Patient Name'].toLowerCase().includes(searchTerm.toLowerCase())
  );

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
        <h1>Patient Details</h1>
        <input
          type="text"
          placeholder="Search by name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '8px', width: '100%', marginBottom: '20px' }}
        />
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Patient ID</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Name</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Age</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Condition</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>ESI Level</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map((patient, index) => (
              <tr key={index}>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{patient['Patient ID']}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{patient['Patient Name']}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{patient.Age}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{patient['Emergency Type']}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{patient['ESI Level']}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default Patients;
