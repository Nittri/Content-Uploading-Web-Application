import { useEffect, useState } from 'react';
import axios from 'axios';
import './Following.css';
import { FaUserCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Following() {
  const [following, setFollowing] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:5000/api/follow/list', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setFollowing(res.data);
      setLoading(false);
    })
    .catch(err => {
      console.error('Error fetching following list:', err);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <div className="following-page"><p>Loading...</p></div>;
  }

  return (
    <div className="following-page">
      <h2 className="heading">Following</h2>

      <div className="user-list">
        {following.length === 0 ? (
          <p>You are not following anyone yet.</p>
        ) : (
          following.map(user => (
            <div key={user._id} className="user-item">
              <FaUserCircle className="profile-icon" />
              <div className="user-text">
                <div className="name-bar">{user.name}</div>
                <div className="status-bar">
                  <Link to={`/channel-stats/${user._id}`} className="stats-link">
                    View Channel Stats
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
