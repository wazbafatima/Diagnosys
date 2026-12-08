
const express = require('express');
const router = express.Router();

const {
    createAlert,
    getAlerts,
    updateAlert
} = require('../controllers/alert.controller');

// Create Alert
router.post('/', createAlert);

// Get All Alerts
router.get('/', getAlerts);

// Update Alert Status
router.put('/:id', updateAlert);

module.exports = router;
