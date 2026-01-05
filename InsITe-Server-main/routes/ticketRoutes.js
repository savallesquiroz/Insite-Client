const express = require('express');
const router = express.Router();

const authenticateToken = require('../middleware/authMiddleware');
const {
  getTickets,
  createTicket,
  getTicketById,
  updateTicket,
  addTicketUpdate
} = require('../controllers/ticketController');

// GET /api/tickets - fetch all tickets
router.get('/', authenticateToken, getTickets);

// POST /api/tickets - create a new ticket
router.post('/', authenticateToken, createTicket);

// GET /api/tickets/:id - get a single ticket by ID
router.get('/:id', authenticateToken, getTicketById);

// PUT /api/tickets/:id - update an existing ticket
router.put('/:id', authenticateToken, updateTicket);

// PATCH to partially update ticket (status, priority, etc.)
router.patch('/:id', authenticateToken, updateTicket);



// POST /api/tickets/:id/updates - add an update (comment) to a ticket
router.post('/:id/updates', authenticateToken, addTicketUpdate);

module.exports = router;
