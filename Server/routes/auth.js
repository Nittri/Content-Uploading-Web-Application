const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/signup', async (req, res) => {
  try {
    console.log(' Signup request:', req.body);

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      console.warn(' Missing signup fields');
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      console.warn('Email already in use:', email);
      return res.status(409).json({ error: 'Email already in use' });
    }

    const user = new User({ username: name, email, password });
    await user.save(); 

    console.log('Signup successful for:', user.email);
    console.log('JWT_SECRET loaded:', !!process.env.JWT_SECRET);

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'Signup successful',
      token,
      user: { id: user._id, username: user.username, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error(' Signup error:', err.stack || err.message || err);
    res.status(500).json({ error: 'Server error' });
  }
});


router.post('/login', async (req, res) => {
  try {
    console.log(' Login request:', req.body);

    const { email, password } = req.body;

    if (!email || !password) {
      console.warn(' Missing login fields');
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      console.warn(' No user found for email:', email);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.warn(' Password mismatch for:', email);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    console.log('Login successful for:', email);
    console.log(' JWT_SECRET loaded:', !!process.env.JWT_SECRET);

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'Login successful',
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error(' Login error:', err.stack || err.message || err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/me', authMiddleware, async (req, res) => {
  try {
    console.log(' Authenticated user ID:', req.user.id);

    const user = await User.findById(req.user.id).select('-passwordHash');
    if (!user) {
      console.warn(' User not found for ID:', req.user.id);
      return res.status(404).json({ error: 'User not found' });
    }

    console.log('User fetched:', user.email);
    res.json({ user });
  } catch (err) {
    console.error(' Me route error:', err.stack || err.message || err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
