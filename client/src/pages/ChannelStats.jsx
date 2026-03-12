import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './ChannelStats.css';

export default function ChannelStats() {
  const { channelId } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    console.log('ChannelStats mounted with channelId:', channelId);

    if (!channelId) {
      console.warn('No channelId provided in URL');
      setLoading(false);
      return;
    }

    // Fetch channel stats
    console.log(' Fetching channel stats...');
    axios.get(`http://localhost:5000/api/channel-stats/${channelId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      console.log('Channel stats response:', res.data); 
      setStats(res.data);
      setLoading(false);
    })
    .catch(err => {
      console.error(' Error fetching channel stats:', err);
      setLoading(false);
    });

    console.log('Fetching videos for comment aggregation...');
    axios.get(`http://localhost:5000/api/videos/by/${channelId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      console.log(' Videos fetched for comment aggregation:', res.data); 
      const allComments = res.data.flatMap(v => v.comments || []);
      console.log(' Aggregated comments:', allComments); 
      setComments(allComments.slice(-10));
    })
    .catch(err => {
      console.error(' Error fetching comments:', err);
    });
  }, [channelId]);

  if (loading) {
    return <div className="channel-stats-page"><p>Loading stats...</p></div>;
  }

  return (
    <div className="channel-stats-page">
      <header className="channel-header">
        <h2>Channel Analytics</h2>
      </header>

      <nav className="channel-tabs">
        <div
          className={`tab ${activeTab === 'overview' ? 'tab_active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </div>
        <div
          className={`tab ${activeTab === 'comments' ? 'tab_active' : ''}`}
          onClick={() => setActiveTab('comments')}
        >
          Comments
        </div>
      </nav>

      {activeTab === 'overview' && stats && (
        <>
          <div className="overview-message">
            Your Channel Gained <strong>{stats.totalViews}</strong> Views Overall
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Videos</h3>
              <p>{stats.totalVideos}</p>
            </div>
            <div className="stat-card">
              <h3>Total Views</h3>
              <p>{stats.totalViews}</p>
            </div>
            <div className="stat-card">
              <h3>Total Watch Time</h3>
              <p>{(stats.totalWatchTimeSec / 3600).toFixed(1)} Hours</p>
            </div>
            <div className="stat-card">
              <h3>Average Watch Time</h3>
              <p>{(stats.averageWatchTimeSec / 60).toFixed(1)} Minutes</p>
            </div>
          </div>
        </>
      )}

      {activeTab === 'comments' && (
        <div className="comments-section">
          <h3>Recent Comments</h3>
          <ul className="comments-list">
            {comments.length === 0 ? (
              <p>No comments yet.</p>
            ) : (
              comments.map((c, i) => (
                <li key={i} className="comment-item">
                  <p><strong>{c.user?.name || 'Anonymous'}:</strong> {c.text}</p>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
