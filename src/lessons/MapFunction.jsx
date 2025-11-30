// Lesson 6: Using Map Function
const MapFunction = () => {
  const plants = [
    { id: 1, name: "Snake Plant", waterFreq: "weekly", emoji: "🌿" },
    { id: 2, name: "Cactus", waterFreq: "monthly", emoji: "🌵" },
    { id: 3, name: "Fern", waterFreq: "daily", emoji: "🍃" },
  ];

  return (
    <div className="lesson">
      <h2>Lesson 6: The Map Function</h2>
      <div className="explanation">
        <p>Map transforms each item in an array and returns a new array.</p>
        <p>In React, we use map to convert data into components.</p>
        <code>array.map(item =&gt; &lt;Component data={`{item}`} /&gt;)</code>
      </div>
      <div className="example">
        {plants.map((plant) => (
          <div key={plant.id} className="map-plant-card">
            <span className="emoji">{plant.emoji}</span>
            <div className="info">
              <h4>{plant.name}</h4>
              <p>💧 Water {plant.waterFreq}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default MapFunction;
