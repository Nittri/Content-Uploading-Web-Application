const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/upload', require('./routes/upload'));  
app.use('/api/videos', require('./routes/videos'));
app.use('/api/comments', require('./routes/comments')); 
app.use('/api/history', require('./routes/history'));
app.use('/api/report', require('./routes/report'));
app.use('/api/stats', require('./routes/stats'));
app.use('/api/follow', require('./routes/follow'));
app.use('/api/user', require('./routes/user'));
app.use('/api/recommendations', require('./routes/recommendations'));
app.use('/api/channel-stats', require('./routes/channelStats'));     
app.use('/api/playlists', require('./routes/playlists'));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/', (req, res) => {
  res.send('MediaServer API is running');
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
