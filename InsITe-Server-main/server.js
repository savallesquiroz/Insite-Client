const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

// Middleware

//Cors - Review this
const corsOptions = {
  origin: ['https://insite-client.onrender.com', 'http://localhost:5173'],
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};
//app.use(cors());
app.use(cors(corsOptions));

app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/tickets', require('./routes/ticketRoutes'));
app.use('/api/assets', require('./routes/assetRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

// Start the server after connecting to DB
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch((err) => {
  console.error('MongoDB connection failed:', err);
  process.exit(1);
});
