const express = require('express');
const router = express.Router();
const Video = require('../models/Video');
const auth = require('../middleware/auth');

router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.trim() === "") return res.json([]);

    const regex = new RegExp(q, "i");

    const results = await Video.find({
      $or: [
        { title: { $regex: regex } },
        { topics: { $elemMatch: { $regex: regex } } },
      ]
    }).populate("uploader", "username");

    res.json(results);

  } catch (err) {
    console.error("Search failed:", err);
    res.status(500).json({ error: "Search failed" });
  }
});

router.post('/save', auth, async (req, res) => {
  try {
    const {
      title,
      description,
      fileUrl,
      thumbnailUrl,
      topics,
      durationSec,
      visibility,
      channelId,
    } = req.body;

    const video = await Video.create({
      uploader: req.user.id,
      title,
      description,
      fileUrl,
      thumbnailUrl,
      topics,
      durationSec,
      visibility,
      channel: channelId,
    });

    res.status(201).json(video);
  } catch (err) {
    console.error('Save video error:', err);
    res.status(500).json({ error: 'Failed to save video metadata' });
  }
});

// Get all public videos (Home page)
router.get('/', async (req, res) => {
  try {
    const videos = await Video.find({
      visibility: 'public',
      status: 'active'
    }).sort({ createdAt: -1 });

    res.json(videos);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch videos' });
  }
});

// Get user's uploaded videos
router.get('/mine', auth, async (req, res) => {
  try {
    const videos = await Video.find({ uploader: req.user.id });
    res.json(videos);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch your videos' });
  }
});

// Get single video by ID
router.get('/:id', async (req, res) => {
  try {
    const video = await Video.findById(req.params.id)
      .populate('uploader', 'username');

    if (!video) return res.status(404).json({ error: 'Video not found' });

    res.json(video);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch video' });
  }
});

// Increment views + watch time
router.post('/watch/:id', auth, async (req, res) => {
  try {
    const { durationSec } = req.body;

    await Video.findByIdAndUpdate(req.params.id, {
      $inc: {
        'stats.views': 1,
        'stats.watchTimeSec': durationSec || 0,
      },
    });

    res.sendStatus(200);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update watch stats' });
  }
});


// Get recommended videos
router.get('/recommendations', async (req, res) => {
  try {
    const recommended = await Video.find({
      visibility: 'public',
      status: 'active'
    })
      .limit(9)
      .sort({ createdAt: -1 });

    res.json(recommended);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch recommendations' });
  }
});

// Get all videos by uploader
router.get('/by/:userId', async (req, res) => {
  try {
    const videos = await Video.find({
      uploader: req.params.userId,
      visibility: 'public',
      status: 'active',
    }).sort({ createdAt: -1 });

    res.json(videos);
  } catch (err) {
    console.error('Error fetching uploader videos:', err);
    res.status(500).json({ error: 'Failed to fetch videos by uploader' });
  }
});

module.exports = router;
