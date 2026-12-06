const express = require('express');
const router = express.Router();
const deviceController = require('../controllers/device.controller');

// POST API ka rasta banaya
router.post('/register', deviceController.registerDevice);

module.exports = router;