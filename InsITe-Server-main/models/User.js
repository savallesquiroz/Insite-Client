
// Mongoose model for a User. Defines what a user document looks like in MongoDB.
// This will be used for authentication as well as role based UI

// Import the mongoose library to define schemas and interact with MongoDB
const mongoose = require('mongoose');

// Define the structure of a user document with required fields and constraints
const userSchema = new mongoose.Schema({
    // The user's email address, must be provided and unique
    email: { type: String, required: true, unique: true },

    // The hashed version of the user's password (for security)
    passwordHash: { type: String, required: true },

    // The role assigned to the user, determines access level
    role: {
        type: String,                                // Stored as a string
        enum: ['EndUser', 'Technician', 'Admin'],    // Must be one of these values
        default: 'EndUser',                          // Defaults to 'EndUser' if not specified
        required: true                               // Must be included when creating a user
    },

    theme: {
        type: String,
        enum: ['light', 'dark', 'system'],
        default: 'system'
    },

    }, { 
    // Automatically adds createdAt and updatedAt timestamp fields
    timestamps: true 
});

// Export the model so it can be used in other parts of the application
module.exports = mongoose.model('User', userSchema);





