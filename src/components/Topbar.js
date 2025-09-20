import React from "react";
import "../styles/Topbar.css";

function Topbar({ isHovered, onHoverToggle }) {
  return (
    <div className="topbar">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search for Quiz Sets, People, Subjects..."
          className="search-box"
        />
      </div>
      <div className="actions-container">
        <button className="btn explore-btn">Explore</button>
        <button className="btn create-btn">+ Create</button>
        <div
          className="profile-icon"
          onMouseEnter={onHoverToggle}
          onMouseLeave={onHoverToggle}
          title="User Profile"
        >
          {isHovered ? (
            <img
              src="https://via.placeholder.com/34x34.png?text=U"
              alt="User"
              className="profile-image"
            />
          ) : (
            <svg
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#666"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="feather feather-user"
            >
              <path d="M20 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M4 21v-2a4 4 0 0 1 3-3.87"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}

export default Topbar;
