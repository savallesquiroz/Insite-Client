// ticketController.js
const Ticket = require('../models/Ticket');

// Get all tickets
exports.getTickets = async (req, res) => {
  try {
    const user = req.user;
    let tickets;

    if (user.role === 'Admin' || user.role === 'Technician') {
      tickets = await Ticket.find().populate('createdBy assignedTo involvedUsers updates.author');
    } else if (user.role === 'EndUser') {
      tickets = await Ticket.find({ createdBy: user.userId }).populate('createdBy assignedTo involvedUsers updates.author');
    } else {
      return res.status(403).json({ message: 'Unauthorized role' });
    }

    res.json(tickets);
  } catch (err) {
    console.error('Error fetching tickets:', err);
    res.status(500).json({ message: 'Failed to fetch tickets' });
  }
};

// Create a new ticket
exports.createTicket = async (req, res) => {
  try {
    const ticketData = {
      ...req.body,
      createdBy: req.user.userId  // use user from JWT middleware
    };
    const ticket = new Ticket(ticketData);
    await ticket.save();
    res.status(201).json(ticket);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create ticket' });
  }
};

// Get ticket by ID
exports.getTicketById = async (req, res) => {
console.log('Updating ticket', req.params.id, req.body);
  try {
    const ticket = await Ticket.findById(req.params.id).populate('createdBy assignedTo involvedUsers updates.author');
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch ticket' });
  }
};

// Update ticket
exports.updateTicket = async (req, res) => {
console.log('Updating ticket', req.params.id, req.body);
  try {
    const ticket = await Ticket.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    res.json(ticket);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update ticket' });
  }
};

// Add update (comment) to ticket
/*
exports.addTicketUpdate = async (req, res) => {
console.log('Updating ticket', req.params.id, req.body);
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

    ticket.updates.push({
      author: req.user.userId,
      message: req.body.message
    });
    ticket.updatedAt = Date.now();
    await ticket.save();

    res.status(201).json(ticket);
  } catch (err) {
    res.status(400).json({ message: 'Failed to add update to ticket' });
  }
};
*/
exports.addTicketUpdate = async (req, res) => {
  console.log('Adding update to ticket', req.params.id, req.body);
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

    const user = req.user;

    // Fix: handle both populated and unpopulated createdBy
    const createdById = ticket.createdBy._id ? ticket.createdBy._id.toString() : ticket.createdBy.toString();
    const isAdminOrTech = user.role === 'Admin' || user.role === 'Technician';
    const isTicketCreator = createdById === user.userId;

    if (!isAdminOrTech && !isTicketCreator) {
      return res.status(403).json({ message: 'Not authorized to add update to this ticket' });
    }

    ticket.updates.push({
      author: user.userId,
      message: req.body.message
    });
    ticket.updatedAt = Date.now();
    await ticket.save();

    res.status(201).json(ticket);
  } catch (err) {
    console.error('Failed to add update to ticket:', err);
    res.status(400).json({ message: 'Failed to add update to ticket' });
  }
};


