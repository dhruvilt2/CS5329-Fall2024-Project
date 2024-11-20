// src/components/LineChart.js
import React from 'react';
import { Line } from 'react-chartjs-2';

const LineChart = ({ data }) => {
  const chartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Number of Emergency Cases',
        data: data, // Pass data as a prop
        borderColor: '#FF6384',
        fill: false,
        tension: 0.4, // For a smooth curve
      },
    ],
  };

  return <Line data={chartData} />;
};

export default LineChart;
