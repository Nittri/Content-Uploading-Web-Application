const express = require('express');
const router = express.Router();
const Video = require('../models/Video');
const Channel = require('../models/Channel');
const User = require('../models/User');
const auth = require('../middleware/auth');

router.get('/:channelId', async (req, res) => {
  try {
    const channelId = req.params.channelId;
    const videos = await Video.find({ channel: channelId });

    const views = videos.reduce((sum, v) => sum + (v.stats?.views || 0), 0);
    const watchTime = videos.reduce((sum, v) => sum + (v.stats?.watchTimeSec || 0), 0);
    const channel = await Channel.findById(channelId);
    const followers = channel ? channel.followers.length : 0;

    res.json({ totalVideos: videos.length, views, watchTime, followers });
  } catch (err) {
    console.error('Channel stats error:', err);
    res.status(500).json({ error: 'Failed to fetch channel stats' });
  }
});

router.get('/following/all', auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.user.id).populate('following');
    if (!currentUser) return res.status(404).json({ error: 'User not found' });

    let totalVideos = 0;
    let totalViews = 0;
    let totalWatchTime = 0;
    let totalFollowers = 0;

    for (const followedChannel of currentUser.following) {
      const videos = await Video.find({ channel: followedChannel._id });
      totalVideos += videos.length;
      totalViews += videos.reduce((sum, v) => sum + (v.stats?.views || 0), 0);
      totalWatchTime += videos.reduce((sum, v) => sum + (v.stats?.watchTimeSec || 0), 0);
      totalFollowers += followedChannel.followers.length;
    }

    res.json({
      followedChannels: currentUser.following.length,
      totalVideos,
      totalViews,
      totalWatchTime,
      totalFollowers,
    });
  } catch (err) {
    console.error('Following stats error:', err);
    res.status(500).json({ error: 'Failed to fetch stats for followed channels' });
  }
});

module.exports = router;
