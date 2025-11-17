const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use('/data', express.static('data'));

// API endpoint to get food data
app.get('/api/food-data', (req, res) => {
  try {
    const csvPath = path.join(__dirname, 'data', 'food-data.csv');
    const csvData = fs.readFileSync(csvPath, 'utf8');
    
    // Parse CSV
    const lines = csvData.trim().split('\n');
    const headers = lines[0].split(',');
    
    const data = lines.slice(1).map(line => {
      const values = line.split(',');
      return {
        amount: parseInt(values[0]),
        food: values[1],
        category: values[2]
      };
    });
    
    res.json(data);
  } catch (error) {
    console.error('Error reading food data:', error);
    res.status(500).json({ error: 'Failed to load food data' });
  }
});

// Filter food data by amount range
app.get('/api/food-data/filter', (req, res) => {
  try {
    const min = parseInt(req.query.min) || 0;
    const max = parseInt(req.query.max) || 100;
    
    const csvPath = path.join(__dirname, 'data', 'food-data.csv');
    const csvData = fs.readFileSync(csvPath, 'utf8');
    
    const lines = csvData.trim().split('\n');
    const data = lines.slice(1).map(line => {
      const values = line.split(',');
      return {
        amount: parseInt(values[0]),
        food: values[1],
        category: values[2]
      };
    }).filter(item => item.amount >= min && item.amount <= max);
    
    res.json(data);
  } catch (error) {
    console.error('Error filtering food data:', error);
    res.status(500).json({ error: 'Failed to filter data' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT}`);
});
