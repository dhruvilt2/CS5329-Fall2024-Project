// src/pages/Patients.js
import React, { useState } from 'react';
import Sidebar from '../components/Sidebar'; // Import the Sidebar component

const mockPatientData = [
  { id: 'P001', name: 'John Doe', age: 45, condition: 'Cardiac Emergency' },
  { id: 'P002', name: 'Jane Smith', age: 32, condition: 'Respiratory Emergency' },
  { id: 'P003', name: 'Mike Johnson', age: 27, condition: 'Stroke' },
  // Add more mock data as needed
];

const Patients = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPatients = mockPatientData.filter((patient) =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar /> {/* Include the sidebar */}
      <main
        style={{
          flexGrow: 1,
          padding: '20px',
          marginTop: 64, // Prevents overlap with the AppBar
          boxSizing: 'border-box', // Ensures padding is included in the width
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
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map((patient) => (
              <tr key={patient.id}>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{patient.id}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{patient.name}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{patient.age}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{patient.condition}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default Patients;
