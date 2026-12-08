
const express = require('express');
const router = express.Router();

const {
    createTicket,
    getTickets,
    updateTicket,
    deleteTicket
} = require('../controllers/ticket.controller');

// Create Ticket
router.post('/', createTicket);

// Get All Tickets
router.get('/', getTickets);

// Update Ticket
router.put('/:id', updateTicket);

// Delete Ticket
router.delete('/:id', deleteTicket);

module.exports = router;
