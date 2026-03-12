const express = require('express');
const router = express.Router();
const Video = require('../models/Video');
const auth = require('../middleware/auth');

router.get('/:channelId', auth, async (req, res) => {
  try {
    const channelId = req.params.channelId;

    const videos = await Video.find({ uploader: channelId });

    if (!videos || videos.length === 0) {
      return res.json({
        totalVideos: 0,
        totalViews: 0,
        totalWatchTimeSec: 0,
        averageWatchTimeSec: 0,
      });
    }

    const totalVideos = videos.length;
    const totalViews = videos.reduce((sum, v) => sum + (v.stats?.views || 0), 0);
    const totalWatchTimeSec = videos.reduce((sum, v) => sum + (v.stats?.watchTimeSec || 0), 0);
    const averageWatchTimeSec = totalWatchTimeSec / totalVideos;

    res.json({
      totalVideos,
      totalViews,
      totalWatchTimeSec,
      averageWatchTimeSec,
    });
  } catch (err) {
    console.error('Channel stats error:', err);
    res.status(500).json({ error: 'Failed to fetch channel stats' });
  }
});

module.exports = router;
