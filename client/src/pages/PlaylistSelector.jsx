const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Playlist = require('../models/Playlist');
import './PlaylistSelector.css'; 

router.post('/', auth, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Playlist name required' });

    const playlist = new Playlist({ name, user: req.user.id });
    await playlist.save();
    res.json(playlist);
  } catch (err) {
    console.error('Error creating playlist:', err);
    res.status(500).json({ error: 'Failed to create playlist' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const playlists = await Playlist.find({ user: req.user.id })
      .populate('videos', 'title thumbnailUrl createdAt');
    res.json(playlists);
  } catch (err) {
    console.error('Error fetching playlists:', err);
    res.status(500).json({ error: 'Failed to fetch playlists' });
  }
});

router.get('/:playlistId', auth, async (req, res) => {
  try {
    const playlist = await Playlist.findOne({ _id: req.params.playlistId, user: req.user.id })
      .populate('videos', 'title thumbnailUrl createdAt');
    if (!playlist) return res.status(404).json({ error: 'Playlist not found' });
    res.json(playlist);
  } catch (err) {
    console.error('Error fetching playlist:', err);
    res.status(500).json({ error: 'Failed to fetch playlist' });
  }
});

router.post('/:playlistId/add', auth, async (req, res) => {
  try {
    const { videoId } = req.body;
    const playlist = await Playlist.findOne({ _id: req.params.playlistId, user: req.user.id });
    if (!playlist) return res.status(404).json({ error: 'Playlist not found' });

    if (!playlist.videos.includes(videoId)) {
      playlist.videos.push(videoId);
      await playlist.save();
    }

    res.json(playlist);
  } catch (err) {
    console.error('Error adding video to playlist:', err);
    res.status(500).json({ error: 'Failed to add video' });
  }
});

router.delete('/:playlistId/remove/:videoId', auth, async (req, res) => {
  try {
    const playlist = await Playlist.findOne({ _id: req.params.playlistId, user: req.user.id });
    if (!playlist) return res.status(404).json({ error: 'Playlist not found' });

    playlist.videos = playlist.videos.filter(v => v.toString() !== req.params.videoId);
    await playlist.save();

    res.json(playlist);
  } catch (err) {
    console.error('Error removing video:', err);
    res.status(500).json({ error: 'Failed to remove video' });
  }
});

router.delete('/:playlistId', auth, async (req, res) => {
  try {
    await Playlist.deleteOne({ _id: req.params.playlistId, user: req.user.id });
    res.json({ success: true });
  } catch (err) {
    console.error('Error deleting playlist:', err);
    res.status(500).json({ error: 'Failed to delete playlist' });
  }
});

module.exports = router;
