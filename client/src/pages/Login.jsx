import { useState, useContext } from 'react';
import './Login.css';
import { FaArrowLeft } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Both fields are required.');
      setTimeout(() => setError(''), 3000);
      return;
    }

    try {
        const res = await fetch("http://localhost:5000/api/auth/login", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        login(data.user, data.token);   
        navigate('/');          
      } else {
        setError(data.error || 'Login failed');
        setTimeout(() => setError(''), 3000);
      }
    } catch (err) {
      setError('Server error. Please try again.');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleClear = () => {
    setEmail('');
    setPassword('');
    setError('');
  };

  const handleBack = () => {
    navigate(-1); // go back one page
  };

  // ✅ New function to redirect to signup
  const handleSignupRedirect = () => {
    navigate('/signup');
  };

  return (
    <div className="login-container">
      <button className="back-button" onClick={handleBack}>
        <FaArrowLeft className="back-icon" /> Back
      </button>

      <div className="login-wrapper">
        <form className="login-form" onSubmit={handleLogin}>
          <h2 className="login-header">Login</h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="button-group">
            <button type="submit">Login</button>
            <button type="button" onClick={handleClear}>Clear</button>
            <button type="button" onClick={handleSignupRedirect}>Sign Up</button>
          </div>
        </form>

        {error && <div className="error-message">{error}</div>}
      </div>
    </div>
  );
}
