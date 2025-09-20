import React from "react";
import Card from "./Card";
import "../styles/Section.css";

function RecentSection({ isHovered }) {
  // Sample data for the recent cards section
  const recentCards = [
    {
      id: 1,
      title: "IB Calculus",
      description:
        "Designed for both SL and HL students, this set covers key topics such as limits, differentiation, and integration, along with their real-world applications.",
      tags: ["Maths", "IB", "Calculus"],
      owner: "Sam Smith",
      ownerAvatar:
        "https://randomuser.me/api/portraits/men/32.jpg",
      stars: 2,
    },
    {
      id: 2,
      title: "IB Calculus",
      description:
        "Designed for both SL and HL students, this set covers key topics such as limits, differentiation, and integration, along with their real-world applications.",
      tags: ["Maths", "IB", "Calculus"],
      owner: "You",
      ownerAvatar:
        "https://randomuser.me/api/portraits/women/44.jpg",
      stars: 1,
    },
  ];

  return (
    <div className="section recent-section">
      <h2>Recent &#8250;</h2>
      <div className={`card-container ${isHovered ? "hovered" : ""}`}>
        {recentCards.map((card) => (
          <Card key={card.id} data={card} highlight={isHovered && card.id === 1} />
        ))}
      </div>
    </div>
  );
}

export default RecentSection;
