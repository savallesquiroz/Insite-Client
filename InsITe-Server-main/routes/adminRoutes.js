const express = require('express');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const authenticateToken = require('../middleware/authMiddleware');

const router = express.Router();

// Middleware to ensure user is admin
function isAdmin(req, res, next) {
  if (req.user.role !== 'Admin') {
    return res.status(403).json({ message: 'Admins only' });
  }
  next();
}

// Helper to escape special regex characters in search string
function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// GET /api/admin/users?search=optional
router.get('/users', authenticateToken, isAdmin, async (req, res) => {
  try {
    const { search } = req.query;

    const filter = search
      ? { email: { $regex: escapeRegex(search), $options: 'i' } }
      : {};

    const users = await User.find(filter, '-passwordHash').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    console.error('Failed to fetch users:', err);
    res.status(500).json({ message: 'Server error fetching users' });
  }
});

// POST /api/admin/users - create user
router.post('/users', authenticateToken, isAdmin, async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }
  if (!['EndUser', 'Technician', 'Admin'].includes(role)) {
    return res.status(400).json({ message: 'Invalid role' });
  }

  try {
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      email,
      passwordHash: hashedPassword,
      role,
      theme: 'system',
    });

    await newUser.save();

    res.status(201).json({ message: 'User created successfully' });
  } catch (err) {
    console.error('Error creating user:', err);
    res.status(500).json({ message: 'Server error creating user' });
  }
});

// DELETE /api/admin/users/:id - delete a user by ID
router.delete('/users/:id', authenticateToken, isAdmin, async (req, res) => {
  try {
    const userId = req.params.id;

    // Optional: Prevent admins from deleting themselves
    if (userId === req.user._id) {
      return res.status(400).json({ message: "Admins can't delete themselves" });
    }

    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error('Error deleting user:', err);
    res.status(500).json({ message: 'Server error deleting user' });
  }
});

// GET /api/admin/users/email/:email - case-insensitive full match
router.get('/users/email/:email', authenticateToken, async (req, res) => {
  if (req.user.role !== 'Admin' && req.user.role !== 'Technician') {
    return res.status(403).json({ message: 'Forbidden' });
  }
  try {
    const { email } = req.params;
    const escapedEmail = escapeRegex(email);
    const user = await User.findOne(
      { email: { $regex: `^${escapedEmail}$`, $options: 'i' } },
      '_id email role'
    );
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    console.error('Lookup email error:', err);
    res.status(500).json({ message: 'Server error during user lookup' });
  }
});

module.exports = router;
