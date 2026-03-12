const mongoose = require('mongoose');

const historySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  video: { type: mongoose.Schema.Types.ObjectId, ref: 'Video' },
  watchedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('WatchHistory', historySchema);
