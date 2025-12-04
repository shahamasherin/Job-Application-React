import React, { useState } from "react";
import User_nav from "./User_nav";
import User_profile from "./User_profile"; 
import "./User_home.css"; // make sure you create this

function User_home() {
  const [showProfile, setShowProfile] = useState(false);

  const handleProfileToggle = () => {
    setShowProfile(!showProfile);
  };

  return (
    <div className="user-home-container">
      <User_nav onProfileClick={handleProfileToggle} />

      {/* Main content */}
      <div className="user-home-content">
        <h2>Welcome to Your Dashboard</h2>
        <p>
          Access your saved jobs, explore new opportunities, and manage your user profile — all in one convenient place.
        </p>
      </div>

      {/* Slide-in profile panel */}
      <div className={`user-profile-panel ${showProfile ? "open" : ""}`}>
        <User_profile />
      </div>

      {/* click outside to close */}
      {showProfile && (
        <div className="overlay" onClick={handleProfileToggle}></div>
      )}
    </div>
  );
}

export default User_home;
