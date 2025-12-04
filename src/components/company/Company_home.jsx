import React, { useState } from 'react'; // 🟢 Added useState
import Company_nav from './Company_nav';
import Company_profile from './Company_profile'; // 🟢 Added profile component import
import './Company_home.css'; // 🟢 Added CSS file import

function Company_home() {
  const [showProfile, setShowProfile] = useState(false); // 🟢 Added state

  const handleProfileToggle = () => { // 🟢 Added toggle handler
    setShowProfile(!showProfile);
  };

  return (
    <div className="company-home-container"> 
      <Company_nav onProfileClick={handleProfileToggle} /> 

      <div className="company-home-content"> 
        <h2>Welcome to Your Company Dashboard</h2>
        <p>Manage your job postings, view applicants, and edit your company profile — all in one place.</p>
      </div>

      {/* 🟢 Added sliding profile panel */}
      <div className={`profile-panel ${showProfile ? 'open' : ''}`}>
        <Company_profile />
      </div>

   
      {showProfile && <div className="overlay" onClick={handleProfileToggle}></div>}
    </div>
  );
}

export default Company_home;
