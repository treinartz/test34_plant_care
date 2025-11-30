// Lesson 5: Data Management - Array of Objects
const DataObjects = () => {
  const plants = [
    { id: 1, name: "Fern", type: "Foliage", emoji: "🌿" },
    { id: 2, name: "Cactus", type: "Succulent", emoji: "🌵" },
    { id: 3, name: "Rose", type: "Flowering", emoji: "🌹" },
    { id: 4, name: "Bamboo", type: "Grass", emoji: "🎋" },
  ];

  return (
    <div className="lesson">
      <h2>Lesson 5: Array of Objects</h2>
      <div className="explanation">
        <p>Objects let us store multiple properties for each item.</p>
        <p>Each plant now has an id, name, type, and emoji.</p>
      </div>
      <div className="example">
        <div className="plant-list">
          {plants.map((plant) => (
            <div key={plant.id} className="object-plant-item">
              <span className="plant-emoji-large">{plant.emoji}</span>
              <div>
                <strong>{plant.name}</strong>
                <p className="plant-type">{plant.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default DataObjects;
