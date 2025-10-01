import React from "react";
import "../index.css"; // optional, can use shared CSS

const Card = ({ name, type, image }) => {
  return (
    <div className="card">
      <img src={image} alt={name} className="pokemon-image" />
      <h2>{name}</h2>
      <p>Type: {type}</p>
    </div>
  );
};

export default Card;
