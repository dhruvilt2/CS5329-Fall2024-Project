// File Name: Sidebar.js
//
// Author: H.Vaseem Ahmed, Dhruvil Thummar and Nikhil Reddy
// Date: 12/01/2024
// Project Group: 01
// 
// CS 5329.003 Fall 2024
// Instructor: Keshav Bhandari

import React from 'react';
import { Drawer, List, ListItem, ListItemText, AppBar, Typography, CssBaseline, Box } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import logo from '../logo.png'; // Adjust the path based on your project structure

const drawerWidth = 240;

/**
 * Sidebar Component
 * Represents the sidebar navigation panel for the Healthcare Triage System.
 * Contains navigation links to different sections of the application and displays a header and footer.
 * 
 * @returns {JSX.Element} - The rendered Sidebar component.
 */
const Sidebar = () => {
  const location = useLocation();

  /**
   * Determines if a page is active by comparing the current path to the given path.
   * @param {string} path - The path to check.
   * @returns {boolean} - True if the given path matches the current path, otherwise false.
   */
  const isActive = (path) => location.pathname === path;

  return (
    <div>
      <CssBaseline />
      {/* Top AppBar with title */}
      <AppBar position="fixed" sx={{ width: `calc(100% - ${drawerWidth}px)`, ml: `${drawerWidth}px` }}>
        <Typography variant="h6" noWrap component="div" sx={{ padding: '16px' }}>
          Healthcare Triage System
        </Typography>
      </AppBar>
      {/* Sidebar Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between', // Ensures footer stays at the bottom
          },
        }}
      >
        {/* Logo Section */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginY: '16px', // Add spacing around the logo
          }}
        >
          <img
            src={logo}
            alt="Healthcare Logo"
            style={{
              maxWidth: '80%',
              height: 'auto',
              borderRadius: '8px', // Optional: Add rounded corners to the logo
            }}
          />
        </Box>
        {/* Navigation Items */}
        <div style={{ flexGrow: 1 }}>
          <List>
            {/* Iterate through navigation items to create list links */}
            {[
              { text: 'Dashboard', path: '/' },
              { text: 'Task Queue', path: '/task-queue' },
              { text: 'Patients', path: '/patients' },
              { text: 'Completed Tasks', path: '/completed-tasks' },
              { text: 'Add Patient', path: '/add-patient' },
            ].map((item) => (
              <ListItem
                key={item.text}
                component={Link}
                to={item.path}
                sx={{
                  borderRadius: '8px', // Rounded corners
                  backgroundColor: isActive(item.path) ? '#f8f9fa' : 'transparent', // Highlight active page
                  color: isActive(item.path) ? '#1976d2' : 'inherit', // Text color for active page
                  padding: isActive(item.path) ? '8px 16px' : '8px', // Add padding to active items
                  marginBottom: '8px', // Add spacing between items
                  '&:hover': {
                    backgroundColor: '#e3f2fd', // Lighter highlight on hover
                  },
                }}
              >
                <ListItemText
                  primary={item.text}
                  sx={{
                    textAlign: 'center', // Center-align text
                    fontWeight: isActive(item.path) ? 'bold' : 'normal', // Bold for active item
                  }}
                />
              </ListItem>
            ))}
          </List>
        </div>
        {/* Footer Section */}
        <Box
          sx={{
            textAlign: 'center',
            padding: '16px',
            fontSize: '12px',
            backgroundColor: '#f8f9fa', // Optional: Give it a distinct background color
            color: '#6c757d', // Optional: Adjust text color for visibility
          }}
        >
          Healthcare Triage System - A project by <br />
          Joseph Nikhil Reddy Maramreddy, Vaseem Ahmed Hothur & Dhruvil Thummar
        </Box>
      </Drawer>
    </div>
  );
};

export default Sidebar;
