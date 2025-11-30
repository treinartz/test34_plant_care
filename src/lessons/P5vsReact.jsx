// Lesson 2: P5.js vs React
const P5vsReact = () => {
  return (
    <div className="lesson">
      <h2>Lesson 2: P5.js vs React</h2>
      <div className="explanation">
        <p>
          <strong>P5.js:</strong> Imperative - you tell the computer HOW to draw
          step-by-step
        </p>
        <p>
          <strong>React:</strong> Declarative - you describe WHAT you want to
          see
        </p>
      </div>
      <div className="comparison">
        <div className="code-block">
          <h4>P5.js approach:</h4>
          <pre>{`function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
  fill(100, 200, 100);
  circle(200, 200, 50);
  text("Plant", 185, 270);
}`}</pre>
        </div>
        <div className="code-block">
          <h4>React approach:</h4>
          <pre>{`function Plant() {
  return (
    <div className="plant-display">
      <div className="circle" />
      <p>Plant</p>
    </div>
  );
}`}</pre>
        </div>
      </div>
    </div>
  );
};
export default P5vsReact;
