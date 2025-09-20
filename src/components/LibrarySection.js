import React from "react";
import Card from "./Card";
import "../styles/Section.css";

function LibrarySection() {
  // Sample data for library cards
  const libraryCards = [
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
      shared: true,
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
      stars: 0,
      shared: false,
    },
    {
      id: 3,
      title: "IB Calculus",
      description:
        "Designed for both SL and HL students, this set covers key topics such as limits, differentiation, and integration, along with their real-world applications.",
      tags: ["Maths", "IB", "Calculus"],
      owner: "You",
      ownerAvatar:
        "https://randomuser.me/api/portraits/women/44.jpg",
      stars: 0,
      shared: false,
    },
  ];

  return (
    <div className="section library-section">
      <h2>My Library &#8250;</h2>
      <div className="card-container">
        {libraryCards.map((card) => (
          <Card key={card.id} data={card} />
        ))}
      </div>
    </div>
  );
}

export default LibrarySection;
