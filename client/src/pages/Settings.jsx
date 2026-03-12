import './Settings.css';
import { FaSignOutAlt } from 'react-icons/fa';
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Settings() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }

    axios.get('http://localhost:5000/api/user/me', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setProfile(res.data);
      setLoading(false);
    })
    .catch(err => {
      console.error('Error fetching user profile:', err);
      setLoading(false);
    });
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) {
    return <div className="settings-layout"><p>Loading profile...</p></div>;
  }

  return (
    <div className="settings-layout">
      <div className="settings-scroll">
        <h2 className="settings-heading">Profile</h2>

        <div className="settings-section">
          <label>User Name</label>
          <div className="readonly-field">{profile?.username || 'Unknown'}</div>
        </div>

        <div className="settings-section">
          <label>Email</label>
          <div className="readonly-field">{profile?.email || 'Unknown'}</div>
        </div>

        <div className="logout-section" onClick={handleLogout}>
          <FaSignOutAlt className="logout-icon" />
          <span>Log Out</span>
        </div>
      </div>
    </div>
  );
}
