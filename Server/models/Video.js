const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  uploader: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  topics: [String],
  tags: [String],
  fileUrl: { type: String, required: true },
  thumbnailUrl: { type: String},
  fileType: { type: String, default: 'video/mp4' },
  resolution: { type: String, default: '1080p' },
  durationSec: { type: Number, default: 0 },
  visibility: { type: String, enum: ['public', 'unlisted'], default: 'public' },
  channel: { type: mongoose.Schema.Types.ObjectId, ref: 'Channel' },
  comments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comment' }],
  stats: {
    views: { type: Number, default: 0 },
    watchTimeSec: { type: Number, default: 0 },
    likes: { type: Number, default: 0 }
  },
  isDraft: { type: Boolean, default: false },
  isProcessing: { type: Boolean, default: false },
  status: { type: String, enum: ['active', 'removed'], default: 'active' }
}, { timestamps: true });
module.exports = mongoose.model('Video', videoSchema);