const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const WatchHistory = require('../models/WatchHistory');

router.post('/', auth, async (req, res) => {
  try {
    const { videoId } = req.body;

    await WatchHistory.deleteOne({ user: req.user.id, video: videoId });

    const entry = new WatchHistory({
      user: req.user.id,
      video: videoId,
      watchedAt: new Date()
    });

    await entry.save();
    res.json(entry);
  } catch (err) {
    console.error('Error saving history:', err);
    res.status(500).json({ error: 'Failed to save history' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const history = await WatchHistory.find({ user: req.user.id })
      .populate('video', 'title thumbnailUrl createdAt')
      .sort({ watchedAt: -1 });

    res.json(history);
  } catch (err) {
    console.error('Error fetching history:', err);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

router.delete('/:videoId', auth, async (req, res) => {
  try {
    await WatchHistory.deleteOne({ user: req.user.id, video: req.params.videoId });
    res.json({ success: true });
  } catch (err) {
    console.error('Error deleting history entry:', err);
    res.status(500).json({ error: 'Failed to delete history entry' });
  }
});

router.delete('/', auth, async (req, res) => {
  try {
    await WatchHistory.deleteMany({ user: req.user.id });
    res.json({ success: true });
  } catch (err) {
    console.error('Error clearing history:', err);
    res.status(500).json({ error: 'Failed to clear history' });
  }
});

module.exports = router;
