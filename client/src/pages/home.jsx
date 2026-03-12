import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Home.css';

export default function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:5000/api/videos/mine', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        setVideos(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching videos:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="home-layout"><p>Loading videos...</p></div>;
  }

  return (
    <div className="home-layout">
      <div className="main-content">
        <div className="video-section">
          <h3>Your Videos</h3>
          <div className="video-grid">
            {videos.length === 0 ? (
              <p>No videos uploaded yet.</p>
            ) : (
              videos.map(video => (
                <Link
                  to={`/watch/${video._id}`}
                  key={video._id}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div className="video-card">
                    <div className="thumbnail">
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          borderRadius: '4px'
                        }}
                      />
                    </div>
                    <div className="video-title">{video.title}</div>
                    <div className="video-meta">
                      {new Date(video.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
