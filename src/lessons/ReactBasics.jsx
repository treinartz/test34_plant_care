import React, { useState, useEffect } from "react";

// Lesson 1: React Basics and JSX
const ReactBasics = () => {
  const greeting = "Welcome to React!";
  const isLearning = true;

  return (
    <div className="lesson">
      <h2>Lesson 1: React Basics & JSX</h2>
      <div className="explanation">
        <p>
          JSX lets us write HTML-like code in JavaScript. It's converted to
          regular JavaScript.
        </p>
      </div>
      <div className="example">
        <h3>{greeting}</h3>
        <p>JavaScript expressions go in curly braces: {2 + 2}</p>
        {isLearning && <p>✓ You're learning React!</p>}
        <div className="plant-icon">🌱</div>
      </div>
    </div>
  );
};
export default ReactBasics;
