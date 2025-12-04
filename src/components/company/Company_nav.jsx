import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaUserCircle } from 'react-icons/fa'; 
import './Company_nav.css'; 

function Company_nav({ onProfileClick }) { 

    const [requestCount, setRequestCount] = useState(0);

    useEffect(() => {
        const lid = sessionStorage.getItem('lid');

        if (lid) {
            axios.post('http://127.0.0.1:8000/myapp/view_job_request/', { lid })
                .then((response) => {
                    setRequestCount(response.data.notification);  
                })
                .catch((error) => {
                    console.error("Notification fetch error:", error);
                });
        }
    }, []);

    const logout = () => {
        const confirmLogout = window.confirm("Are you sure you want to log out?");
        if (!confirmLogout) return;

        const lid = sessionStorage.getItem('lid');
        const userData = { lid };

        axios.post('http://127.0.0.1:8000/myapp/all_logout/', userData)
            .then((response) => {
                if (response.data.task === 'success') {
                    sessionStorage.clear();
                    window.location.href = '/login';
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
        <nav className="company-nav"> 
            <div className="nav-logo">JobPortal</div>
            <ul className="nav-links">
                <li><a href="/company_home">Home</a></li>
                <li><a href="/add_job">Add Job</a></li>
                <li><a href="/view_job">View Job</a></li>

                <li className="notification-item">
                    <a href="/view_request_job">
                        Job Requests
                        {requestCount > 0 && (
                            <span className="notification-badge">{requestCount}</span>
                        )}
                    </a>
                </li>
               
                <li>
                    <button className="profile-icon-btn" onClick={onProfileClick}>
                        <FaUserCircle size={22} title="Profile" />
                    </button>
                </li>

                <li><button onClick={logout} className="logout-btn">Logout</button></li>
            </ul>
        </nav>
    );
}

export default Company_nav;
