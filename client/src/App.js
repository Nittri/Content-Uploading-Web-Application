import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/home';
import Watch from './pages/Watch';
import Upload from './pages/Upload';
import Login from './pages/Login';
import Signup from './pages/Signup';
import MyUploads from './pages/MyUploads';
import Settings from './pages/Settings';
import Search from './pages/Search';
import Recommendations from './pages/Recommendations';
import Playlists from './pages/Playlists';
import ReportBugs from './pages/ReportBugs';
import ReportThankYou from './pages/ReportThankYou';
import History from './pages/History';
import Following from './pages/Following';
import ChannelStats from './pages/ChannelStats';
import Navbar from './components/navbar/navbar';
import PlaylistDetail from './pages/PlaylistDetail';
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <div >
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/watch/:id" element={<Watch />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/search" element={<Search />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/playlists" element={<Playlists />} />
        <Route path="/report-bugs" element={<ReportBugs />} />
        <Route path="/report-thankyou" element={<ReportThankYou />} />
        <Route path="/playlist/:playlistId" element={<PlaylistDetail />} />

        <Route path="/upload" element={<ProtectedRoute><Upload /></ProtectedRoute>} />
        <Route path="/my-uploads" element={<ProtectedRoute><MyUploads /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
        <Route path="/following" element={<ProtectedRoute><Following /></ProtectedRoute>} />
        <Route path="/channel-stats/:channelId" element={<ProtectedRoute><ChannelStats /></ProtectedRoute>} />
      </Routes>
      </div>
    </Router>
  );
}
