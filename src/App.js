import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import RecentSection from "./components/RecentSection";
import LibrarySection from "./components/LibrarySection";
import "./styles/App.css";

function App() {
  const [isHovered, setIsHovered] = useState(false);

  const handleHoverToggle = () => {
    setIsHovered(!isHovered);
  };

  return (
    <div className="App">
      <Sidebar />
      <div className="main-content">
        <Topbar
          isHovered={isHovered}
          onHoverToggle={handleHoverToggle}
        />
        <div className="centered-content">
          <RecentSection isHovered={isHovered} />
          <LibrarySection />
        </div>
      </div>
    </div>
  );
}

export default App;
