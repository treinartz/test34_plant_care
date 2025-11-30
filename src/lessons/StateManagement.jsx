import React, { useState } from "react";

const StateManagement = () => {
  const PlantWithWatering = ({ plant }) => {
    const [isWatered, setIsWatered] = useState(false);

    return (
      <div className={`watering-card ${isWatered ? "watered" : ""}`}>
        <span className="plant-emoji-xl">{plant.emoji}</span>
        <h4>{plant.name}</h4>
        <button
          onClick={() => setIsWatered(!isWatered)}
          className="water-button"
        >
          {isWatered ? "💧 Watered!" : "🚰 Water Plant"}
        </button>
      </div>
    );
  };

  const plants = [
    { id: 1, name: "Aloe Vera", emoji: "🌵" },
    { id: 2, name: "Peace Lily", emoji: "🌸" },
    { id: 3, name: "Spider Plant", emoji: "🌿" },
  ];

  return (
    <div className="lesson">
      <h2>Lesson 8: State Management</h2>
      <div className="explanation">
        <p>State lets components remember and update information.</p>
        <p>useState hook: const [value, setValue] = useState(initialValue)</p>
        <p>Each plant card manages its own watered state independently.</p>
      </div>
      <div className="example cards-grid">
        {plants.map((plant) => (
          <PlantWithWatering key={plant.id} plant={plant} />
        ))}
      </div>
    </div>
  );
};

export default StateManagement;
