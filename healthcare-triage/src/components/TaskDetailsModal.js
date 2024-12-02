// File Name: TaskDetailsModal.js
//
// Author: H.Vaseem Ahmed, Dhruvil Thummar and Nikhil Reddy
// Date: 12/01/2024
// Project Group: 01
// 
// CS 5329.003 Fall 2024
// Instructor: Keshav Bhandari

import React from 'react';

/**
 * TaskDetailsModal Component
 * Displays detailed information about a specific healthcare task in a modal.
 * The modal includes information such as Patient ID, Task Type, Urgency Level, Estimated Time, Cost, and Arrival Time.
 * It also includes a button to close the modal.
 * 
 * @param {Object} props - The props object.
 * @param {Object} props.task - The task object containing task details.
 * @param {Function} props.onClose - The function to call when the modal is closed.
 * 
 * @returns {JSX.Element|null} - The rendered TaskDetailsModal component or null if no task is provided.
 */
const TaskDetailsModal = ({ task, onClose }) => {
  // If no task is provided, return null to avoid rendering the modal
  if (!task) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Task Details</h2>
        {/* Display task details such as Patient ID, Task Type, Urgency Level, etc. */}
        <p><strong>Patient ID:</strong> {task.id}</p>
        <p><strong>Task Type:</strong> {task.type}</p>
        <p><strong>Urgency Level:</strong> {task.urgency}</p>
        <p><strong>Estimated Time:</strong> {task.time} minutes</p>
        <p><strong>Cost:</strong> ${task.cost}</p>
        <p><strong>Arrival Time:</strong> {task.arrival}</p>
        {/* Close button to close the modal */}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default TaskDetailsModal;
