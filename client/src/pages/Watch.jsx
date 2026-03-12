import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import './Watch.css';

export default function Watch() {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [isFollowing, setIsFollowing] = useState(false);
  const [otherVideos, setOtherVideos] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/videos/${id}`)
      .then(res => {
        setVideo(res.data);

        axios.get(`http://localhost:5000/api/comments/${id}`)
          .then(r => setComments(r.data))
          .catch(err => console.error('Error fetching comments:', err));

        const token = localStorage.getItem('token');
        if (token && res.data.uploader?._id) {
          axios.get(`http://localhost:5000/api/follow/status/${res.data.uploader._id}`, {
            headers: { Authorization: `Bearer ${token}` }
          })
          .then(r => setIsFollowing(r.data.isFollowing))
          .catch(err => console.error('Follow status error:', err));

          axios.get(`http://localhost:5000/api/videos/by/${res.data.uploader._id}`, {
            headers: { Authorization: `Bearer ${token}` }
          })
          .then(r => {
            const list = Array.isArray(r.data) ? r.data.filter(v => v._id !== id) : [];
            setOtherVideos(list);
          })
          .catch(err => console.error('Other videos error:', err));
        }
      })
      .catch(err => console.error('Error fetching video:', err));
  }, [id]);

  const addToHistory = (videoId) => {
    const token = localStorage.getItem('token');
    if (!token) return;

    axios.post(
      'http://localhost:5000/api/history',
      { videoId },
      { headers: { Authorization: `Bearer ${token}` } }
    )
    .then(res => {
      console.log('History entry added:', res.data);
    })
    .catch(err => console.error('Error adding to history:', err));
  };

  const handlePostComment = () => {
    const token = localStorage.getItem('token');
    if (!newComment.trim()) return;

    axios.post(
      `http://localhost:5000/api/comments/${id}`,
      { text: newComment },
      { headers: { Authorization: `Bearer ${token}` } }
    )
    .then(res => {
      setComments([res.data, ...comments]);
      setNewComment('');
    })
    .catch(err => console.error('Error posting comment:', err));
  };

  const handleFollow = () => {
    const token = localStorage.getItem('token');
    if (!token || !video?.uploader?._id) return;

    axios.post(
      `http://localhost:5000/api/follow/${video.uploader._id}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    )
    .then(res => setIsFollowing(res.data.isFollowing))
    .catch(err => console.error('Error following user:', err));
  };

  if (!video) return <div className="watch-layout"><p>Loading...</p></div>;

  return (
    <div className="watch-layout">
      <div className="watch-scroll">
        <div className="main-content">
          <div className="video-area">
            <div className="video-wrapper">
              <video
                src={video.fileUrl}
                controls
                onPlay={() => addToHistory(video._id)}
              />
            </div>
          </div>

          <div className="side-thumbnails">
            {otherVideos.length === 0 ? (
              <p>No other videos from this creator.</p>
            ) : (
              otherVideos.map(v => (
                <Link
                  to={`/watch/${v._id}`}
                  key={v._id}
                  className="thumbnail-link"
                >
                  <div className="thumbnail">
                    <div className="thumbnail-image">
                      {v.thumbnailUrl ? (
                        <img src={v.thumbnailUrl} alt={v.title || 'Video thumbnail'} className="thumbnail-img" />
                      ) : (
                        <div className="thumbnail-placeholder">thumbnail</div>
                      )}
                    </div>
                  </div>

                  <div className="thumbnail-title">
                      {v.title}
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="video-info">
          <h1 className="video-title">{video.title}</h1>
          <p className="video-description">{video.description}</p>
          <p className="video-id">Video ID: {video._id}</p>
          <div className="user-info">
            <span className="user-icon">👤</span>
            <span>{video.uploader?.username || 'Unknown User'}</span>
            <button className="follow-button" onClick={handleFollow}>
              {isFollowing ? 'Unfollow' : 'Follow'}
            </button>
          </div>
        </div>

        <div className="comments-wrapper">
          <div className="comments-section">
            <div className="comments-heading">Comments</div>
            <div className="comment-input-row">
              <textarea
                className="comment-input"
                placeholder="Add a comment..."
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
              />
              <button className="post-button" onClick={handlePostComment}>
                Post
              </button>
            </div>
            <div className="comment-list">
              {comments.map((c, idx) => (
                <div className="comment-item" key={idx}>
                  <strong>{c.user?.username || 'Anonymous'}:</strong> {c.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
