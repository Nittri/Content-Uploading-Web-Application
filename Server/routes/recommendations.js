const express = require('express');
const router = express.Router();
const Video = require('../models/Video');
const User = require('../models/User');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.user.id).populate('following');
    if (!currentUser) return res.status(404).json({ error: 'User not found' });

    const followedIds = currentUser.following.map(u => u._id);

    const videos = await Video.find({
      uploader: { $in: followedIds },
      visibility: 'public',
      status: 'active'
    })
    .populate('uploader', 'username') 
    .sort({ createdAt: -1 })
    .limit(20);

    res.json(videos);
  } catch (err) {
    console.error('Recommendations error:', err);
    res.status(500).json({ error: 'Failed to fetch recommendations' });
  }
});

module.exports = router;
