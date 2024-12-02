// File Name: NotificationPanel.js
//
// Author: H.Vaseem Ahmed, Dhruvil Thummar and Nikhil Reddy
// Date: 12/01/2024
// Project Group: 01
// 
// CS 5329.003 Fall 2024
// Instructor: Keshav Bhandari

import React from 'react';

// Mock data for notifications to simulate the data that might be fetched from a backend
const mockNotifications = [
  { id: 1, message: 'Patient P001 requires immediate attention!', type: 'critical' },
  { id: 2, message: 'New diagnostic test added for patient P002.', type: 'info' },
  { id: 3, message: 'Patient P004 has shown signs of improvement.', type: 'update' },
];

/**
 * NotificationPanel Component
 * Displays a list of notifications, which include messages related to patient status.
 * Notifications are categorized by type, such as 'critical', 'info', or 'update',
 * which affects the styling of each notification.
 * 
 * @returns {JSX.Element} - The rendered NotificationPanel component.
 */
const NotificationPanel = () => {
  return (
    <div className="notification-panel">
      <h2>Notifications</h2>
      <ul>
        {/* Iterate over each notification in the mock data and render it as a list item */}
        {mockNotifications.map((notification) => (
          <li key={notification.id} className={`notification ${notification.type}`}>
            {/* Display the notification message and style based on its type */}
            {notification.message}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationPanel;
