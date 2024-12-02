// File Name: server.js
//
// Author: H.Vaseem Ahmed, Dhruvil Thummar and Nikhil Reddy
// Date: 12/01/2024
// Project Group: 01
// 
// CS 5329.003 Fall 2024
// Instructor: Keshav Bhandari
//
// The main entry point for backend application, managing routing, handling API requests, and integrating with other modules.

/**
 * Healthcare Triage System Server
 * This server manages healthcare triage tasks using an Express backend and a MinHeap for prioritization.
 */

const fs = require('fs');
const csv = require('csv-parser');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { MinHeap } = require('./heap');
const createCsvWriter = require('csv-writer').createObjectCsvWriter;

const app = express();
const PORT = 5000;

app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(bodyParser.json()); // Parse incoming JSON requests

const dataset = []; // Array to store patient data loaded from CSV
const taskQueue = new MinHeap(); // MinHeap to manage task prioritization
const completedTasks = []; // Array to track completed tasks

const csvFilePath = 'Syntheic_Dataset_TriageSystem.csv'; // Path to the CSV file

/**
 * Calculate the balanced cost of a healthcare task based on emergency type and urgency.
 * @param {string} emergencyType - The type of emergency.
 * @param {number} urgency - The urgency level of the task.
 * @returns {number} - The calculated cost.
 */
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

    return Math.round(baseCost * multiplier); // Calculate and return the final cost
};

/**
 * Generate an estimated time to complete a task based on urgency level.
 * @param {number} urgency - The urgency level of the task.
 * @returns {number} - The estimated time in minutes.
 */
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

/**
 * Calculate the elapsed time since the patient checked in.
 * @param {string} arrivalTime - The check-in time of the patient.
 * @returns {number} - The elapsed time in minutes.
 */
const calculateElapsedTime = (arrivalTime) => {
    const arrival = new Date(arrivalTime); // Parse the arrival time
    const now = new Date(); // Get the current time
    return Math.floor((now - arrival) / 60000); // Convert milliseconds to minutes and return
};

// Load CSV dataset
fs.createReadStream(csvFilePath)
    .pipe(csv())
    .on('data', (row) => {
        dataset.push(row); // Add row data to the dataset array

        // Parse urgency level and calculate cost and estimated time
        const urgency = parseInt(row['ESI Level']);
        const cost = calculateCost(row['Emergency Type'], urgency);
        const time = generateTime(urgency);

        // Insert the task into the MinHeap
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
        console.log('CSV file successfully loaded.'); // Log when CSV loading is complete
    });

/**
 * Endpoint to retrieve all tasks from the heap.
 */
app.get('/tasks', (req, res) => {
    res.json(taskQueue.getHeap()); // Respond with the entire heap as JSON
});

/**
 * Endpoint to mark a task as completed and remove it from the heap.
 * @param {string} id - The ID of the task to complete.
 */
app.delete('/tasks/:id', (req, res) => {
    const taskId = req.params.id;
    const heap = taskQueue.getHeap();
    const taskIndex = heap.findIndex((task) => task.id === taskId); // Find the task by ID

    if (taskIndex !== -1) {
        // Remove the task from the heap
        const [completedTask] = heap.splice(taskIndex, 1);
        completedTasks.push(completedTask); // Add to completed tasks array
        taskQueue.heapify(); // Restore the heap property after removal
        res.json({ message: 'Task completed', task: completedTask }); // Respond with the completed task
    } else {
        res.status(404).json({ message: 'Task not found' }); // Task ID not found
    }
});

/**
 * Endpoint to retrieve the patient dataset.
 */
app.get('/patients', (req, res) => {
    res.json(dataset); // Respond with the entire dataset as JSON
});

/**
 * Endpoint to retrieve completed tasks.
 */
app.get('/completed-tasks', (req, res) => {
    res.json(completedTasks); // Respond with the list of completed tasks
});

/**
 * Endpoint to retrieve alerts based on elapsed time and urgency.
 */
app.get('/alerts', (req, res) => {
    const alerts = taskQueue
        .getHeap()
        .filter((task) => {
            const elapsedTime = calculateElapsedTime(task.arrival); // Calculate elapsed time for each task
            return elapsedTime > alertThresholds[task.urgency]; // Check if elapsed time exceeds the threshold
        })
        .sort((a, b) => a.urgency - b.urgency || calculateElapsedTime(b.arrival) - calculateElapsedTime(a.arrival)) // Sort by urgency and elapsed time
        .slice(0, 5); // Limit to top 5 alerts

    res.json(alerts); // Respond with the list of alerts
});

/**
 * Endpoint to add a new patient to the dataset and heap.
 */
app.post('/add-patient', (req, res) => {
    const newPatient = req.body;

    // Validate input
    if (!newPatient['Patient ID'] || !newPatient['Patient Name']) {
        return res.status(400).json({ message: 'Patient ID and Name are required.' }); // Return error if validation fails
    }

    // Append to CSV
    const csvWriter = createCsvWriter({
        path: csvFilePath,
        append: true,
        header: Object.keys(newPatient).map((key) => ({ id: key, title: key })), // Create headers based on patient data
    });

    csvWriter
        .writeRecords([newPatient]) // Write the new patient data to the CSV file
        .then(() => {
            dataset.push(newPatient); // Update in-memory dataset
            res.status(200).json({ message: 'Patient added successfully.' }); // Respond with success message
        })
        .catch((error) => {
            console.error('Error writing to CSV:', error); // Log error if CSV writing fails
            res.status(500).json({ message: 'Error adding patient.' }); // Respond with error message
        });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`); // Log server startup information
});
