const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const BugReport = require('../models/BugReport');

router.post('/', auth, async (req, res) => {
  try {
    const { priority, details } = req.body;

    if (!details || !priority) {
      return res.status(400).json({ error: 'Priority and details are required' });
    }

    const report = new BugReport({
      user: req.user.id,
      priority: priority.charAt(0).toUpperCase() + priority.slice(1), // normalize case
      details
    });

    await report.save();
    res.json({ success: true, report });
  } catch (err) {
    console.error('Error saving bug report:', err);
    res.status(500).json({ error: 'Failed to save bug report' });
  }
});

module.exports = router;
