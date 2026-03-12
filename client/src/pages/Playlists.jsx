import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Playlists.css';
import { FaUpload } from 'react-icons/fa';

export default function Playlists() {
  const [playlists, setPlaylists] = useState([]);
  const [newName, setNewName] = useState('');
  const [selectedPlaylistId, setSelectedPlaylistId] = useState('');
  const [videoIdToAdd, setVideoIdToAdd] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:5000/api/playlists', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setPlaylists(res.data))
    .catch(err => console.error('Error fetching playlists:', err));
  }, []);

  const createPlaylist = () => {
    const token = localStorage.getItem('token');
    axios.post('http://localhost:5000/api/playlists', { name: newName }, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setPlaylists([...playlists, res.data]);
      setNewName('');
    })
    .catch(err => console.error('Error creating playlist:', err));
  };

  const addVideoToPlaylist = () => {
    const token = localStorage.getItem('token');
    if (!selectedPlaylistId || !videoIdToAdd) return;

    axios.post(
      `http://localhost:5000/api/playlists/${selectedPlaylistId}/add`,
      { videoId: videoIdToAdd },
      { headers: { Authorization: `Bearer ${token}` } }
    )
    .then(res => {
      setPlaylists(playlists.map(p => p._id === res.data._id ? res.data : p));
      setVideoIdToAdd('');
    })
    .catch(err => console.error('Error adding video:', err));
  };

  return (
    <div className="playlists-layout">
      <aside className="playlists-sidebar">
        <div className="sidebar-section">
          <h3>History</h3>
          <Link to="/history" className="sidebar-item">View Watch History</Link>
        </div>

        <div className="sidebar-section">
          <h3>My Playlists</h3>
          {playlists.length === 0 ? (
            <p className="sidebar-item">No playlists yet</p>
          ) : (
            playlists.map(p => (
              <Link key={p._id} to={`/playlist/${p._id}`} className="sidebar-item">
                {p.name} ({p.videos.length})
              </Link>
            ))
          )}
        </div>

        <div className="sidebar-section">
          <h3>Create Playlist</h3>
          <input
            type="text"
            placeholder="New playlist name"
            value={newName}
            onChange={e => setNewName(e.target.value)}
          />
          <button onClick={createPlaylist}>Create</button>
        </div>

        <div className="sidebar-section">
          <h3>Add Video to Playlist</h3>
          <select
            value={selectedPlaylistId}
            onChange={e => setSelectedPlaylistId(e.target.value)}
          >
            <option value="">Select playlist</option>
            {playlists.map(p => (
              <option key={p._id} value={p._id}>{p.name}</option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Video ID"
            value={videoIdToAdd}
            onChange={e => setVideoIdToAdd(e.target.value)}
          />

          <button onClick={addVideoToPlaylist}>Add Video</button>
        </div>

        <div className="user-profile">
          <FaUpload className="sidebar-icon settings" /> Upload
        </div>
      </aside>

      <div className="playlists-scroll-area">
        <main className="playlists-main">
          <div className="playlist-grid">
            {playlists.length === 0 ? (
              <p>No playlists created yet.</p>
            ) : (
              playlists.map(p => (
                <div key={p._id} className="playlist-card">
                  <div className="thumbnail">
                    {p.videos.length > 0 && p.videos[p.videos.length - 1].thumbnailUrl ? (
                      <img
                        src={p.videos[p.videos.length - 1].thumbnailUrl}
                        alt={p.videos[p.videos.length - 1].title || 'Playlist thumbnail'}
                        className="playlist-thumbnail-img"
                      />
                    ) : (
                      <div className="thumbnail-placeholder">No videos yet</div>
                        )}
                      </div>
                      <div className="playlist-title">{p.name}</div>
                      <p>{p.videos.length} videos</p>
                      <Link to={`/playlist/${p._id}`}>View</Link>
                    </div>
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
