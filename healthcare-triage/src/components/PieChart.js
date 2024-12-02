// File Name: PieChart.js
//
// Author: H.Vaseem Ahmed, Dhruvil Thummar and Nikhil Reddy
// Date: 12/01/2024
// Project Group: 01
// 
// CS 5329.003 Fall 2024
// Instructor: Keshav Bhandari

import React from 'react';
import { Pie } from 'react-chartjs-2';

/**
 * PieChart Component
 * Displays a Pie chart representing healthcare data using react-chartjs-2.
 * The data is passed as a prop and visualized in a chart with different segments for each category.
 * Categories include 'Cardiac Emergencies', 'Trauma', 'Stroke', 'Minor Cuts', and 'Others'.
 * Each category is represented by a different color.
 * 
 * @param {Object} props - The props object.
 * @param {Array<number>} props.data - Array of data values for each category.
 * 
 * @returns {JSX.Element} - The rendered PieChart component.
 */
const PieChart = ({ data }) => {
  // Define the chart data structure, including labels and datasets
  const chartData = {
    labels: ['Cardiac Emergencies', 'Trauma', 'Stroke', 'Minor Cuts', 'Others'], // Labels for each category
    datasets: [
      {
        data: data, // Pass data as a prop to the chart
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'], // Set colors for each segment
      },
    ],
  };

  // Render the Pie chart using the react-chartjs-2 library
  return <Pie data={chartData} />;
};

export default PieChart;
