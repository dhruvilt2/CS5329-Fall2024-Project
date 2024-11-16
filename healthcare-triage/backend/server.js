const fs = require('fs');
const csv = require('csv-parser');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { MinHeap } = require('./heap');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

const dataset = [];
const taskQueue = new MinHeap();

// Function to calculate balanced cost
const calculateCost = (emergencyType, urgency) => {
  const baseCosts = {
    'Cardiac Emergency': 2000,
    'Respiratory Emergency': 1500,
    Stroke: 2500,
    'Severe Infection': 1800,
    'Minor Injury': 500,
  };

  const urgencyMultiplier = {
    1: 1.5, // Highest urgency
    2: 1.3,
    3: 1.1,
    4: 1.0,
    5: 0.8, // Lowest urgency
  };

  const baseCost = baseCosts[emergencyType] || 1000; // Default cost if type is missing
  const multiplier = urgencyMultiplier[urgency] || 1.0;

  return Math.round(baseCost * multiplier);
};

// Function to generate estimated time based on urgency
const generateTime = (urgency) => {
  const timeRanges = {
    1: [10, 20],
    2: [20, 30],
    3: [30, 40],
    4: [40, 50],
    5: [50, 60],
  };

  const [min, max] = timeRanges[urgency] || [30, 60]; // Default range if urgency is invalid
  return Math.floor(Math.random() * (max - min + 1)) + min; // Random time within the range
};

// Load CSV dataset
fs.createReadStream('Syntheic_Dataset_TriageSystem.csv')
  .pipe(csv())
  .on('data', (row) => {
    dataset.push(row);

    // Include all urgency levels (1-5)
    const urgency = parseInt(row['ESI Level']);
    const cost = calculateCost(row['Emergency Type'], urgency);
    const time = generateTime(urgency); // Generate time based on urgency
    taskQueue.insert({
      id: row['Patient ID'],
      type: row['Emergency Type'],
      urgency: urgency,
      time: time,
      cost: cost,
      arrival: row['Patient Check-In Time'],
    });
  })
  .on('end', () => {
    console.log('CSV file successfully loaded.');
  });

// Serve tasks from heap
app.get('/tasks', (req, res) => {
  res.json(taskQueue.getHeap());
});

// Serve patient dataset
app.get('/patients', (req, res) => {
  res.json(dataset);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
