import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import './PlaylistDetail.css';

export default function PlaylistDetail() {
  const { playlistId } = useParams();
  const [playlist, setPlaylist] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get(`http://localhost:5000/api/playlists/${playlistId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setPlaylist(res.data))
    .catch(err => console.error('Error fetching playlist:', err));
  }, [playlistId]);

  if (!playlist) return <div className="playlist-detail"><p>Loading...</p></div>;

  return (
    <div className="playlist-detail">
      <h2>{playlist.name}</h2>
      <div className="video-grid">
        {playlist.videos.length === 0 ? (
          <p>No videos in this playlist yet.</p>
        ) : (
          playlist.videos.map(v => (
            <Link
              key={v._id}
              to={`/watch/${v._id}`}
              className="video-card"
            >
              <div className="thumbnail">
                {v.thumbnailUrl ? (
                  <img src={v.thumbnailUrl} alt={v.title} className="thumbnail-img" />
                ) : (
                  <div className="thumbnail-placeholder">thumbnail</div>
                )}
              </div>
              <div className="video-title">{v.title}</div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
