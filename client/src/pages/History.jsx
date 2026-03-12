import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './History.css';
import { FaTrash, FaSearch } from 'react-icons/fa';

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:5000/api/history', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setHistory(res.data);
      setLoading(false);
    })
    .catch(err => {
      console.error('Error fetching history:', err);
      setLoading(false);
    });
  }, []);

  const deleteEntry = (videoId) => {
    const token = localStorage.getItem('token');
    axios.delete(`http://localhost:5000/api/history/${videoId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => {
      setHistory(history.filter(h => h.video._id !== videoId));
    })
    .catch(err => console.error('Error deleting history entry:', err));
  };

  const clearHistory = () => {
    const token = localStorage.getItem('token');
    axios.delete('http://localhost:5000/api/history', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => setHistory([]))
    .catch(err => console.error('Error clearing history:', err));
  };

  const filteredHistory = history.filter(h =>
    h.video.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="history-layout"><p>Loading...</p></div>;

  return (
    <div className="history-layout">
      <div className="history-left">
        <div className="history-header">
          <h2>Watch History</h2>
          <button className="clear-btn" onClick={clearHistory}>Clear All</button>
        </div>
        <div className="history-scroll">
          {filteredHistory.length === 0 ? (
            <p>No videos found.</p>
          ) : (
            filteredHistory.map(entry => (
              <div key={entry._id} className="history-item">
                <Link to={`/watch/${entry.video._id}`} className="video-link">
                  <div className="thumbnail">
                    {entry.video.thumbnailUrl ? (
                      <img src={entry.video.thumbnailUrl} alt={entry.video.title} />
                    ) : null}
                  </div>
                  <div className="text-block">
                    <div className="title-line">{entry.video.title}</div>
                    <div className="subtitle-line">
                      Watched on {new Date(entry.watchedAt).toLocaleString()}
                    </div>
                  </div>
                </Link>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="history-right">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search Watch History"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <FaSearch className="search-icon" />
        </div>
      </div>
    </div>
  );
}
