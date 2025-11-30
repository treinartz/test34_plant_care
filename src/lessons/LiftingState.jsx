import React, { useState } from "react";

const LiftingState = () => {
  const PlantItem = ({ plant, onToggleWater }) => {
    return (
      <div className={`lifted-plant-card ${plant.isWatered ? "watered" : ""}`}>
        <span className="plant-emoji-xl">{plant.emoji}</span>
        <h4>{plant.name}</h4>
        <p className="water-needs">Needs water {plant.waterFrequency}</p>
        <button
          onClick={() => onToggleWater(plant.id)}
          className="water-button"
        >
          {plant.isWatered ? "💧 Watered" : "🚰 Water"}
        </button>
      </div>
    );
  };

  const [plants, setPlants] = useState([
    {
      id: 1,
      name: "Monstera",
      emoji: "🌿",
      waterFrequency: "weekly",
      isWatered: false,
    },
    {
      id: 2,
      name: "Snake Plant",
      emoji: "🌵",
      waterFrequency: "bi-weekly",
      isWatered: false,
    },
    {
      id: 3,
      name: "Pothos",
      emoji: "🍃",
      waterFrequency: "weekly",
      isWatered: false,
    },
  ]);

  const handleToggleWater = (plantId) => {
    setPlants(
      plants.map((plant) =>
        plant.id === plantId ? { ...plant, isWatered: !plant.isWatered } : plant
      )
    );
  };

  const wateredCount = plants.filter((p) => p.isWatered).length;
  const totalCount = plants.length;

  return (
    <div className="lesson">
      <h2>Lesson 9: Lifting State Up</h2>
      <div className="explanation">
        <p>
          <strong>Problem:</strong> In Lesson 8, each component had its own
          state - we couldn't track total watered plants.
        </p>
        <p>
          <strong>Solution:</strong> Move state to parent component and pass
          down data + update functions.
        </p>
        <p>
          This allows us to share state between components and calculate
          aggregate data.
        </p>
      </div>

      <div className="stats-panel">
        <h3>Garden Statistics</h3>
        <p>
          Plants Watered: <strong>{wateredCount}</strong> / {totalCount}
        </p>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(wateredCount / totalCount) * 100}%` }}
          />
        </div>
      </div>

      <div className="example cards-grid">
        {plants.map((plant) => (
          <PlantItem
            key={plant.id}
            plant={plant}
            onToggleWater={handleToggleWater}
          />
        ))}
      </div>

      <div className="code-highlight">
        <h4>Key Concept:</h4>
        <pre>{`// State lives in parent
const [plants, setPlants] = useState([...]);

// Parent passes down function
<PlantItem onToggleWater={handleToggleWater} />

// Child calls function
onClick={() => onToggleWater(plant.id)}`}</pre>
      </div>
    </div>
  );
};

export default LiftingState;
