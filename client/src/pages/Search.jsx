import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import './Home.css';

export default function Search() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const query = params.get('q');

  useEffect(() => {
    if (!query) {
      setResults([]);
      setLoading(false);
      return;
    }

    axios.get(`http://localhost:5000/api/videos/search?q=${encodeURIComponent(query)}`)
      .then(res => {
        setResults(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Search error:', err);
        setLoading(false);
      });
  }, [query]);

  if (loading) {
    return <div className="home-layout"><p>Searching...</p></div>;
  }

  return (
    <div className="home-layout">
      <div className="main-content">
        <div className="home-icon"><h2>Search Results</h2></div>

        <div className="video-section">
          <h3>Results for "{query}"</h3>
          <div className="video-grid">
            {results.length === 0 ? (
              <p>No videos found.</p>
            ) : (
              results.map(video => (
                <Link
                    to={`/watch/${video._id}`}
                    key={video._id}
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <div className="video-card">
                      {video.thumbnailUrl ? (
                        <img src={video.thumbnailUrl} className="thumbnail" />
                      ) : (
                        <div className="thumbnail-placeholder">No Image</div>
                      )}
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
