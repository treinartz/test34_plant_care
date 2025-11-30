// Lesson 4: Data Management - Array
const DataArray = () => {
  const plants = ["Fern", "Cactus", "Rose", "Succulent"];

  return (
    <div className="lesson">
      <h2>Lesson 4: Data in an Array</h2>
      <div className="explanation">
        <p>Instead of hardcoding each plant, we store data in an array.</p>
        <p>This makes it easier to add, remove, or modify items.</p>
      </div>
      <div className="example">
        <div className="plant-list">
          {plants.map((plant, index) => (
            <div key={index} className="simple-plant-item">
              🪴 {plant}
            </div>
          ))}
        </div>
        <p className="note">Array: {JSON.stringify(plants)}</p>
      </div>
    </div>
  );
};
export default DataArray;
