import React, { useState } from "react";
import "./App.css";
import ReactBasics from "./lessons/ReactBasics";
import P5vsReact from "./lessons/P5vsReact";
import ComponentsProps from "./lessons/ComponentsProps";
import DataArray from "./lessons/DataArray";
import DataObjects from "./lessons/DataObjects";
import MapFunction from "./lessons/MapFunction";
import CardWrapper from "./lessons/CardWrapper";
import StateManagement from "./lessons/StateManagement";
import LiftingState from "./lessons/LiftingState";
import Routing from "./lessons/Routing";

const App = () => {
  const [currentLesson, setCurrentLesson] = useState(1);

  const lessons = [
    { num: 1, title: "React Basics", component: <ReactBasics /> },
    { num: 2, title: "P5.js vs React", component: <P5vsReact /> },
    { num: 3, title: "Components & Props", component: <ComponentsProps /> },
    { num: 4, title: "Data Array", component: <DataArray /> },
    { num: 5, title: "Array of Objects", component: <DataObjects /> },
    { num: 6, title: "Map Function", component: <MapFunction /> },
    { num: 7, title: "Card Wrapper", component: <CardWrapper /> },
    { num: 8, title: "State Management", component: <StateManagement /> },
    { num: 9, title: "Lifting State", component: <LiftingState /> },
    { num: 10, title: "Navigation & Routing", component: <Routing /> },
  ];

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌱 React Plant Care Tutorial</h1>
        <p>Learn React concepts through a plant care app</p>
      </header>

      <nav className="lesson-nav">
        {lessons.map((lesson) => (
          <button
            key={lesson.num}
            onClick={() => setCurrentLesson(lesson.num)}
            className={currentLesson === lesson.num ? "active" : ""}
          >
            {lesson.num}. {lesson.title}
          </button>
        ))}
      </nav>

      <main className="lesson-container">
        {lessons[currentLesson - 1].component}
      </main>

      <footer className="lesson-footer">
        <button
          onClick={() => setCurrentLesson(Math.max(1, currentLesson - 1))}
          disabled={currentLesson === 1}
        >
          ← Previous
        </button>
        <span>
          Lesson {currentLesson} of {lessons.length}
        </span>
        <button
          onClick={() =>
            setCurrentLesson(Math.min(lessons.length, currentLesson + 1))
          }
          disabled={currentLesson === lessons.length}
        >
          Next →
        </button>
      </footer>
    </div>
  );
};

export default App;
