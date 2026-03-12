import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './ReportBugs.css';

export default function ReportBugs() {
  const [priority, setPriority] = useState('');
  const [details, setDetails] = useState('');
  const navigate = useNavigate();

  const submitReport = (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    axios.post('http://localhost:5000/api/report', { priority, details }, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => {
      setPriority('');
      setDetails('');
      navigate('/report-thankyou');
    })
    .catch(err => console.error('Error submitting bug report:', err));
  };

  return (
    <div className="report-bugs-layout">
      <div className="report-bugs-scroll">
        <h2 className="header">Report Bugs</h2>

        <form onSubmit={submitReport}>
          <div className="section">
            <label className="label">Priority</label>
            <div className="priority-options">
              <label>
                <input
                  type="radio"
                  name="priority"
                  value="low"
                  checked={priority === 'low'}
                  onChange={(e) => setPriority(e.target.value)}
                />
                Low
              </label>
              <label>
                <input
                  type="radio"
                  name="priority"
                  value="medium"
                  checked={priority === 'medium'}
                  onChange={(e) => setPriority(e.target.value)}
                />
                Medium
              </label>
              <label>
                <input
                  type="radio"
                  name="priority"
                  value="high"
                  checked={priority === 'high'}
                  onChange={(e) => setPriority(e.target.value)}
                />
                High
              </label>
            </div>
          </div>

          <div className="section">
            <label className="label">Details</label>
            <textarea
              placeholder="Describe the bug..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="submit-btn">Submit Report</button>
        </form>
      </div>
    </div>
  );
}
