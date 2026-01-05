const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: 'https://insite-client.onrender.com',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/tickets', require('./routes/ticketRoutes'));
app.use('/api/assets', require('./routes/assetRoutes'));

// Connect to DB and start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch(err => console.error('MongoDB connection error:', err));
