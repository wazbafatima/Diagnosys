const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db'); 

// Saare Routes import karein
const deviceRoutes = require('./routes/device.routes');
const metricRoutes = require('./routes/metric.routes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); 

// Routes ko connect karein
app.use('/api/devices', deviceRoutes);  // Device register karne ke liye
app.use('/api/metrics', metricRoutes);  // Agent se data receive karne ke liye

// Test Route
app.get('/', (req, res) => {
    res.json({ message: 'DiagnoSys Backend is running! 🚀' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});