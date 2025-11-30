// Lesson 7: Card Wrapper Component
const Card = ({ children, title }) => {
  return (
    <div className="card-wrapper">
      {title && <h3 className="card-title">{title}</h3>}
      <div className="card-content">{children}</div>
    </div>
  );
};

const CardWrapper = () => {
  const plants = [
    { id: 1, name: "Monstera", emoji: "🌿", light: "Medium" },
    { id: 2, name: "Pothos", emoji: "🍃", light: "Low" },
    { id: 3, name: "Fiddle Leaf", emoji: "🌳", light: "Bright" },
  ];

  return (
    <div className="lesson">
      <h2>Lesson 7: Card Wrapper Component</h2>
      <div className="explanation">
        <p>A wrapper component provides consistent styling and structure.</p>
        <p>
          The Card component uses "children" to wrap any content we pass to it.
        </p>
      </div>
      <div className="example cards-grid">
        {plants.map((plant) => (
          <Card key={plant.id} title={plant.name}>
            <div className="card-plant">
              <div className="plant-emoji-xl">{plant.emoji}</div>
              <p>☀️ {plant.light} light</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
export default CardWrapper;
