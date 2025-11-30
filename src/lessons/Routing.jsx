import React, { useState } from "react";

const Routing = () => {
  const [currentView, setCurrentView] = useState("home");

  const NavButton = ({ view, label, emoji }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`nav-btn ${currentView === view ? "active" : ""}`}
    >
      {emoji} {label}
    </button>
  );

  return (
    <div className="lesson">
      <h2>Lesson 10: Navigation & Routing</h2>
      <div className="explanation">
        <p>
          Routing lets users navigate between different "pages" or views in your
          app.
        </p>
        <p>
          Real apps use React Router, but we'll simulate routing with state to
          understand the concept.
        </p>
        <p>Each "route" renders different content based on the current view.</p>
      </div>

      <div className="routing-demo">
        <nav className="demo-navbar">
          <NavButton view="home" label="Home" emoji="🏠" />
          <NavButton view="plants" label="My Plants" emoji="🌱" />
          <NavButton view="care" label="Care Guide" emoji="📖" />
          <NavButton view="about" label="About" emoji="ℹ️" />
        </nav>

        <div className="view-content">
          {currentView === "home" && (
            <div className="view">
              <h3>🏠 Welcome Home</h3>
              <p>
                Welcome to your plant care dashboard! Use the navigation above
                to explore different sections.
              </p>
              <div className="home-stats">
                <div className="stat-card">
                  <div className="stat-emoji">🌿</div>
                  <div className="stat-number">12</div>
                  <div className="stat-label">Total Plants</div>
                </div>
                <div className="stat-card">
                  <div className="stat-emoji">💧</div>
                  <div className="stat-number">3</div>
                  <div className="stat-label">Need Water Today</div>
                </div>
              </div>
            </div>
          )}

          {currentView === "plants" && (
            <div className="view">
              <h3>🌱 My Plants</h3>
              <p>Here's your plant collection:</p>
              <div className="plant-grid">
                <div className="mini-plant">🌿 Monstera</div>
                <div className="mini-plant">🌵 Snake Plant</div>
                <div className="mini-plant">🍃 Pothos</div>
                <div className="mini-plant">🌸 Peace Lily</div>
              </div>
            </div>
          )}

          {currentView === "care" && (
            <div className="view">
              <h3>📖 Care Guide</h3>
              <div className="care-tips">
                <div className="tip">
                  <strong>💧 Watering:</strong> Check soil moisture before
                  watering. Most plants prefer slightly dry soil between
                  waterings.
                </div>
                <div className="tip">
                  <strong>☀️ Light:</strong> Place plants according to their
                  light needs. Most houseplants prefer bright, indirect light.
                </div>
                <div className="tip">
                  <strong>🌡️ Temperature:</strong> Keep plants away from drafts
                  and extreme temperature changes.
                </div>
              </div>
            </div>
          )}

          {currentView === "about" && (
            <div className="view">
              <h3>ℹ️ About This App</h3>
              <p>This plant care app demonstrates React routing concepts:</p>
              <ul className="about-list">
                <li>State-based navigation (currentView)</li>
                <li>Conditional rendering based on route</li>
                <li>Active navigation styling</li>
                <li>Component composition for different views</li>
              </ul>
              <p className="about-note">
                In production apps, you'd use React Router which provides
                URL-based routing, browser history, and more features!
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="code-highlight">
        <h4>Routing Pattern:</h4>
        <pre>{`const [currentView, setCurrentView] = useState('home');

// Navigation
<button onClick={() => setCurrentView('plants')}>
  My Plants
</button>

// Conditional rendering
{currentView === 'plants' && <PlantsView />}
{currentView === 'care' && <CareGuide />}`}</pre>
      </div>
    </div>
  );
};

export default Routing;
