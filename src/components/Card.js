import React from "react";
import "../styles/Card.css";

function Card({ data, highlight }) {
  const { title, description, tags, owner, ownerAvatar, stars } = data;

  // Star rating display helper
  const renderStars = () => {
    const starElements = [];
    for (let i = 0; i < stars; i++) {
      starElements.push(
        <span key={i} className="star">
          ★
        </span>
      );
    }
    return starElements;
  };

  return (
    <div className={`card ${highlight ? "highlighted" : ""}`}>
      <div className="card-header">
        <span className="badge">IB Calculus</span>
        <button className="more-options">&#8230;</button>
      </div>
      <p className="card-description">{description}</p>
      <p className="card-tags">
        Tags: {tags.join(", ")}
      </p>
      <div className="owner-info">
        <img
          src={ownerAvatar}
          alt={`${owner} avatar`}
          className="owner-avatar"
        />
        <div className="owner-details">
          <span className="owner-name">{owner}</span>
          <span className="owner-stars">{renderStars()}</span>
        </div>
      </div>
    </div>
  );
}

export default Card;
