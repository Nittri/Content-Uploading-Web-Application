const express = require('express');
const router = express.Router();
const Video = require('../models/Video');
const auth = require('../middleware/auth');

router.get('/feed', async (req, res) => {
  try {
    const videos = await Video.find({ visibility: 'public', status: 'active' })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(videos);
  } catch (err) {
    console.error('Home feed error:', err);
    res.status(500).json({ error: 'Failed to fetch feed' });
  }
});

router.get('/personalized', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const videos = await Video.find({
      $or: [
        { uploader: { $in: (await User.findById(userId)).following } },
        { topics: { $in: (await User.findById(userId)).interests } }
      ],
      visibility: 'public',
      status: 'active'
    })
    .sort({ createdAt: -1 })
    .limit(20);

    res.json(videos);
  } catch (err) {
    console.error('Personalized feed error:', err);
    res.status(500).json({ error: 'Failed to fetch personalized feed' });
  }
});

router.get('/mine', auth, async (req, res) => {
  try {
    const videos = await Video.find({ uploader: req.user.id })
      .sort({ createdAt: -1 });
    res.json(videos);
  } catch (err) {
    console.error('My uploads error:', err);
    res.status(500).json({ error: 'Failed to fetch my uploads' });
  }
});

module.exports = router;
