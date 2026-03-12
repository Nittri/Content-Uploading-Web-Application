const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

router.post('/:userId', auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.user.id);
    const targetUserId = req.params.userId;

    if (!currentUser) return res.status(404).json({ error: 'User not found' });

    const isFollowing = currentUser.following.includes(targetUserId);

    if (isFollowing) {
      currentUser.following = currentUser.following.filter(
        id => id.toString() !== targetUserId
      );
    } else {
      currentUser.following.push(targetUserId);
    }

    await currentUser.save();
    res.json({ isFollowing: !isFollowing });
  } catch (err) {
    console.error('Follow error:', err);
    res.status(500).json({ error: 'Failed to follow/unfollow user' });
  }
});

router.get('/status/:userId', auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.user.id);
    const targetUserId = req.params.userId;

    if (!currentUser) return res.status(404).json({ error: 'User not found' });

    const isFollowing = currentUser.following.includes(targetUserId);
    res.json({ isFollowing });
  } catch (err) {
    console.error('Follow status error:', err);
    res.status(500).json({ error: 'Failed to check follow status' });
  }
});

router.get('/list', auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.user.id).populate('following', 'name');
    if (!currentUser) return res.status(404).json({ error: 'User not found' });

    res.json(currentUser.following);
  } catch (err) {
    console.error('Error fetching following list:', err);
    res.status(500).json({ error: 'Failed to fetch following list' });
  }
});

module.exports = router;
