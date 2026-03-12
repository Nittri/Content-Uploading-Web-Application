import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ReportThankYou.css';

export default function ReportThankYou() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/home');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="report-thankyou-layout">
      <div className="report-thankyou-scroll">
        <h2 className="thank-you-heading">Thank You For Reporting.</h2>
        <div className="message-box">
          <p className="message-text">
            We appreciate your effort in helping us maintain a bug free and enjoyable platform for all our users. 
            <br />Your report has been received and will be reviewed by our team.
          </p>
          <p className="message-text">
            Returning to the home page .....
          </p>
        </div>
      </div>
    </div>
  );
}

