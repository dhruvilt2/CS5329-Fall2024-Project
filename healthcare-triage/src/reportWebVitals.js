// File Name: reportWebVitals.js
//
// Author: H.Vaseem Ahmed, Dhruvil Thummar and Nikhil Reddy
// Date: 12/01/2024
// Project Group: 01
// 
// CS 5329.003 Fall 2024
// Instructor: Keshav Bhandari

/**
 * Function to report web vitals.
 * Measures and logs various performance metrics like CLS, FID, FCP, LCP, and TTFB.
 * 
 * @param {function} onPerfEntry - Callback function to handle the performance metrics.
 */
const reportWebVitals = onPerfEntry => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry); // Measure Cumulative Layout Shift
      getFID(onPerfEntry); // Measure First Input Delay
      getFCP(onPerfEntry); // Measure First Contentful Paint
      getLCP(onPerfEntry); // Measure Largest Contentful Paint
      getTTFB(onPerfEntry); // Measure Time to First Byte
    });
  }
};

export default reportWebVitals;