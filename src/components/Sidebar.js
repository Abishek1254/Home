import React from "react";
import "../styles/Sidebar.css";

function Sidebar() {
  return (

    <div className="sidebar">

      <div className="logo">
        <span className="r">r</span> revise<span className="la">la</span>
      </div>
      
      <nav>
        <ul>
          <li className="active">
            <span role="img" aria-label="home">🏠</span> Home
          </li>

          <li>
            <span role="img" aria-label="library">📚</span> My Library
          </li>

          <li>
            <span role="img" aria-label="shared">👥</span> Shared With Me
          </li>

          <li>
            <span role="img" aria-label="bookmark">🔖</span> Bookmarked
          </li>

          <li>
            <span role="img" aria-label="recent">🕒</span> Recent
          </li>

          <li>
            <span role="img" aria-label="trash">🗑️</span> Trash
          </li>
          
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="create-class-btn">Create A Class</button>
        <button className="join-class-btn">Join A Class</button>
      </div>

    </div>

  );
}

export default Sidebar;
