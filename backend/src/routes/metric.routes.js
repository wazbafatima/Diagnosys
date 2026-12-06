const express = require('express');
const router = express.Router();
const metricController = require('../controllers/metric.controller');

router.post('/send', metricController.receiveMetrics);

module.exports = router;