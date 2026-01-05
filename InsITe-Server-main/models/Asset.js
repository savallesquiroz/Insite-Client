// Mongoose model for an Asset. Defines what an asset document looks like in MongoDB.

// Import the mongoose library to define schemas and interact with MongoDB
const mongoose = require('mongoose');

// Define the structure and constraints for an asset document
const assetSchema = new mongoose.Schema({
    // Hostname of the asset (e.g., computer name), required
    hostname: { type: String },

    // Serial number of the asset, used for tracking, required
    serialNumber: {
    type: String,
        required: true,
        unique: true, // Enforce uniqueness at DB level
        index: true
    },

    // Reference to the User who the asset is currently assigned to (optional)
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

    // Physical or logical location of the asset (e.g., "HQ - Room 204")
    location: { type: String },

    // Date the asset was issued to a user or department
    dateIssued: { type: Date },

    // Date the warranty expires for this asset
    warrantyExpiration: { type: Date },

    // Timestamp for when the asset was added to the system
    createdAt: { type: Date, default: Date.now }
});

// Export the Asset model so it can be used in other parts of the app
module.exports = mongoose.model('Asset', assetSchema);
