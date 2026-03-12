import React, { useState, useEffect, useContext } from "react";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import "./navbar.css";
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import { FaUpload } from 'react-icons/fa';
import { IoMdHome } from "react-icons/io";
import { RiSlideshow2Fill } from "react-icons/ri";
import { AuthContext } from '../../context/AuthContext';
import { FaRegUser } from "react-icons/fa";
import { MdHistory } from "react-icons/md";
import { CgPlayList } from "react-icons/cg";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const toggleDropdown = () => setDropdownVisible(!dropdownVisible);
  const toggleSidebar = () => setSidebarVisible(!sidebarVisible);

  useEffect(() => {
    setSidebarVisible(false);
    setDropdownVisible(false);
  }, [location.pathname]);

  const profilePic = user
    ? "https://cdn-icons-png.flaticon.com/512/9131/9131529.png"
    : "https://img.freepik.com/premium-vector/gray-avatar-icon-vector-illustration_276184-163.jpg";

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className='navbar'> 
      <div className="navbar-left">
        <div className="navbarHamburger" onClick={toggleSidebar}>
          <MenuIcon />
        </div>
        {sidebarVisible && (
          <div className="navbar-sidebar-dropdown">
            {user && (
              <>
                <Link to="/settings" className="navbar-sidebar-item">
                  <FaRegUser className="sidebar-icon settings" /> Profile
                </Link>
                <Link to="/upload" className="navbar-sidebar-item">
                  <FaUpload className="sidebar-icon settings" /> Upload
                </Link>
              </>
            )}
            <Link to="/" className="navbar-sidebar-item">
              <IoMdHome className="sidebar-icon settings" /> Home
            </Link>
            <Link to="/recommendations" className="navbar-sidebar-item">
              <RiSlideshow2Fill className="sidebar-icon settings" /> Recommend
            </Link>
            <Link to="/history" className="navbar-sidebar-item">
              <MdHistory className="sidebar-icon settings" /> History
            </Link>
            <Link to="/playlists" className="navbar-sidebar-item">
              <CgPlayList  className="sidebar-icon settings" /> Playlists
            </Link>
          </div>
        )}
      </div>

      <div className="navbar-middle">
        <form className="navsearchbar" onSubmit={handleSearch}>
          <input
            type="text"
            id='navsearchbartext'
            placeholder="Find More..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="navsearchbaricon">
            <SearchIcon />
          </button>
        </form>
      </div>

      <div className="navbar-right">
        <img
          onClick={toggleDropdown}
          className='navbar-profile-pic'
          src={profilePic}
          alt="profile-pic"
        />
        {dropdownVisible && (
          <div className='navbar-profile-dropdown'>
            {!user && (
              <Link to="/login" className='navbar-profile-Login'>Login</Link>
            )}
            {user && (
              <>

                <Link to="/report-bugs" className="navbar-profile-item">
                  <div className="dropdown-icon" /> Any Bugs?
                </Link>
                <div className='navbar-profile-Logout' onClick={handleLogout}>
                  Logout
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
