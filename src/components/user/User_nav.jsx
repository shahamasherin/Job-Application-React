import axios from 'axios';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './User_nav.css';   
import { FaBell } from 'react-icons/fa';
import { FaUser } from 'react-icons/fa';

function User_nav({ onProfileClick }) {
    const navigate = useNavigate();

    const handleNotificationClick = () => {
        navigate('/notification'); // go to notification page
    };

    const logout = () => {
        const confirmLogout = window.confirm("Are you sure you want to log out?");
        if (!confirmLogout) return;

        const lid = sessionStorage.getItem('lid');
        const userData = { lid };

        axios.post('http://127.0.0.1:8000/myapp/all_logout/', userData)
            .then((response) => {
                if (response.data.task === 'success') {
                    sessionStorage.clear();
                    navigate('/login');
                } else {
                    alert('Logout failed!');
                }
            })
            .catch((error) => {
                console.error('Logout error:', error);
                alert('Error occurred while logging out.');
            });
    };

    return (
        <nav className="user-nav">
            <div className="nav-left">
                <h3 className="logo">User Panel</h3>
            </div>

            <ul className="nav-links">
                <li><a href="/user_home">Home</a></li>
                <li><a href="/view_job_user">View Jobs</a></li>

                {/* Notification bell icon */}
                <li className="notif-icon">
                    <button onClick={handleNotificationClick}>
                        <FaBell size={20} />
                    </button>
                </li>

<li className="notif-icon">
  <button className="nav-btn" onClick={onProfileClick}>
    <FaUser size={18} />
  </button>
</li>

                <li><a href="/changepassword">Change Password</a></li>

                <li><button className="logout-btn" onClick={logout}>Logout</button></li>
            </ul>
        </nav>
    );
}

export default User_nav;
