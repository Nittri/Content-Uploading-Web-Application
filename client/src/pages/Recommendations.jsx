import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Home.css'; 

export default function Recommendations() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:5000/api/recommendations', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        setVideos(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching recommendations:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="home-layout"><p>Loading recommendations...</p></div>;
  }

  return (
    <div className="home-layout">
      <div className="main-content">

        <div className="video-section">
          <h3>Videos from People You Follow</h3>
          <div className="video-grid">
            {videos.length === 0 ? (
              <p>No recommendations yet. Follow creators to see their videos here.</p>
            ) : (
              videos.map(video => (
                <Link
                  to={`/watch/${video._id}`}
                  key={video._id}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div className="video-card">
                    <img src={video.thumbnailUrl} className="thumbnail" />
                    <div className="video-title">{video.title}</div>
                    <div className="video-meta">
                      {new Date(video.createdAt).toLocaleDateString()}
                    </div>
                    <div className="video-uploader">
                      {video.uploader?.username || 'Unknown Creator'}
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
