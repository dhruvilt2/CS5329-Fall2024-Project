// File Name: App.test.js
//
// Author: H.Vaseem Ahmed, Dhruvil Thummar and Nikhil Reddy
// Date: 12/01/2024
// Project Group: 01
// 
// CS 5329.003 Fall 2024
// Instructor: Keshav Bhandari

import { render, screen } from '@testing-library/react';
import App from './App';

/**
 * Test case to check if the main application renders correctly.
 * Looks for the presence of an element with the text 'learn react'.
 */
test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i); // Search for an element that contains 'learn react'
  expect(linkElement).toBeInTheDocument(); // Assert that the element is in the document
});