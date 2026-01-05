
// Mongoose model for a Ticket. Defines what a Ticket document looks like in MongoDB.

const mongoose = require('mongoose');

// Define the structure and constraints for a ticket document
const ticketSchema = new mongoose.Schema({
    // Title of the ticket, required field
    title: { type: String, required: true },

    // Description of the issue or request - this is where the user describes their problem
    description: { type: String, required: true },


    // Priority level of the ticket: must be selected by the user
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'], // Only allowed values
        required: true
    },
    
    // Status of the ticket - tracks the state of the request
    status: {
        type: String,
        enum: ['Open', 'In Progress', 'Closed'], // Valid status values
        default: 'Open'
    },

    // Reference to the User who created the ticket (required)
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    // Reference to the User (Technician) assigned to the ticket (optional, starts unassigned)
    assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
    },

    // Array of User IDs who are involved in the ticket (e.g., CC'd users, notified users)
    involvedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],

    // Chronological list of updates/comments added by users
    updates: [{
        author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Who posted the update
        message: { type: String, required: true }, // The update content
        timestamp: { type: Date, default: Date.now } // When it was posted
    }],

    // Timestamp of when the ticket was created
    createdAt: { type: Date, default: Date.now },

    // Timestamp of the last update to the ticket
    updatedAt: { type: Date, default: Date.now }
});

// Export the Ticket model so it can be used in other parts of the app
module.exports = mongoose.model('Ticket', ticketSchema);

