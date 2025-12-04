import React from 'react';
import './Admin.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Admin_home() {
      
      const navigate=useNavigate();
      const logout = () => {
        const confirmLogout = window.confirm("Are you sure you want to log out?");
        if (!confirmLogout) {
            return;
        }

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

        
    <div className="admin-home">
      <nav>
        <li><a href="/admin_home">Home</a></li>
        <li><a href="/view_company">Company Verification</a></li>
        <li><button onClick={logout}>Logout</button></li>

      </nav>
      <h3>Hi Admin 👋</h3>
    </div>
  );
}

export default Admin_home;
