const express = require('express');
const multer = require('multer');
const path = require('path');
const auth = require('../middleware/auth');
const Video = require('../models/Video');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.fieldname === 'thumbnail' && !file.mimetype.startsWith('image/')) {
      console.warn(`Rejected thumbnail: ${file.originalname} (${file.mimetype})`);
      return cb(new Error('Invalid thumbnail format'));
    }
    cb(null, true);
  }
});

router.post(
  '/',
  auth,
  upload.fields([
    { name: 'video', maxCount: 1 },
    { name: 'thumbnail', maxCount: 1 }
  ]),
  async (req, res) => {
    try {
      console.log('Authenticated user:', req.user?.id);
      console.log('Request body:', req.body);
      console.log('Uploaded files:', req.files);

      const { title, description, topics } = req.body;
      const videoFile = req.files?.video?.[0];
      const thumbnailFile = req.files?.thumbnail?.[0];

      if (!videoFile) {
        console.error(' No video file received');
        return res.status(400).json({ error: 'Video file is required' });
      }

      console.log('Parsed fields:', {
        title,
        description,
        topics,
        videoFile: videoFile.filename,
        thumbnailFile: thumbnailFile?.filename
      });

      const video = await Video.create({
        uploader: req.user.id,
        title,
        description,
        topics: topics ? topics.split(',').map(t => t.trim()) : [],
        fileUrl: `${req.protocol}://${req.get('host')}/uploads/${videoFile.filename}`,
        thumbnailUrl: thumbnailFile ? `${req.protocol}://${req.get('host')}/uploads/${thumbnailFile.filename}` : '',
        durationSec: 0
      });

      console.log('Video document created:', video);
      res.status(201).json({ message: 'Video uploaded successfully', video });
    } catch (err) {
      console.error(' Upload error:', err.stack || err.message || err);
      res.status(500).json({ error: 'Upload failed' });
    }
  }
);


module.exports = router;
