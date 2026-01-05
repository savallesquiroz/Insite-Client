
/*
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret';

async function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Missing token' });

  try {
    const user = jwt.verify(token, JWT_SECRET);

    // 🔍 Log user object decoded from JWT
    console.log('Decoded JWT user:', user);

    // 🛠 Try coercing to ObjectId
    const userDoc = await User.findById(new mongoose.Types.ObjectId(user.userId));
    if (!userDoc) {
      return res.status(403).json({ message: 'User not found' });
    }

    req.user = user; // Still attach decoded user
    next();
  } catch (err) {
    console.error('JWT Verification Error:', err);
    return res.status(403).json({ message: 'Invalid token' });
  }
}

module.exports = authenticateToken;
*/

const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret';

async function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Missing token' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    console.log('Decoded JWT user:', decoded);

    const userDoc = await User.findById(new mongoose.Types.ObjectId(decoded.userId));
    if (!userDoc) {
      return res.status(403).json({ message: 'User not found' });
    }

    req.user = {
      userId: userDoc._id.toString(),
      role: userDoc.role,
      email: userDoc.email
    };

    next();
  } catch (err) {
    console.error('JWT Verification Error:', err);
    return res.status(403).json({ message: 'Invalid token' });
  }
}

module.exports = authenticateToken;
