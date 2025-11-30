// Lesson 3: Components and Props
const PlantCard = ({ name, emoji, color }) => {
  return (
    <div className="plant-card" style={{ borderColor: color }}>
      <div className="plant-emoji">{emoji}</div>
      <h4>{name}</h4>
    </div>
  );
};

const ComponentsProps = () => {
  return (
    <div className="lesson">
      <h2>Lesson 3: Components & Props</h2>
      <div className="explanation">
        <p>
          Components are reusable pieces of UI. Props pass data to components.
        </p>
        <p>
          Think of components as functions that return UI, and props as their
          arguments.
        </p>
      </div>
      <div className="example">
        <PlantCard name="Fern" emoji="🌿" color="#2d5016" />
        <PlantCard name="Cactus" emoji="🌵" color="#4a7c59" />
        <PlantCard name="Flower" emoji="🌸" color="#c94b6b" />
      </div>
    </div>
  );
};
export default ComponentsProps;
