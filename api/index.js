const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// API routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// For a full API implementation, add your routes here

module.exports = app;