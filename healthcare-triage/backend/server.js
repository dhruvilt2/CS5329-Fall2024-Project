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

const dataset = []; // To store the dataset

// Load CSV dataset
fs.createReadStream('Syntheic_Dataset_TriageSystem.csv')
  .pipe(csv())
  .on('data', (row) => {
    dataset.push(row);
  })
  .on('end', () => {
    console.log('CSV file successfully loaded.');
  });

// Serve dataset
app.get('/patients', (req, res) => {
  res.json(dataset);
});

// Task API
const taskQueue = new MinHeap();

app.get('/tasks', (req, res) => {
  res.json(taskQueue.getHeap());
});

app.post('/tasks', (req, res) => {
  const { id, type, urgency, time, cost, arrival } = req.body;
  taskQueue.insert({ id, type, urgency, time, cost, arrival });
  res.json({ message: 'Task added', heap: taskQueue.getHeap() });
});

app.delete('/tasks', (req, res) => {
  const topTask = taskQueue.extractMin();
  res.json({ message: 'Task processed', task: topTask, heap: taskQueue.getHeap() });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
