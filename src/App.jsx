import React, { useState } from "react";
import EarthquakeMap from "./components/EarthquakeMap";
import Sidebar from "./components/Sidebar";
import ErrorBoundary from "./components/ErrorBoundary";
import "./styles/main.css";

export default function App() {
  const [minMag, setMinMag] = useState(0);
  const [showSidebar, setShowSidebar] = useState(true);

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Earthquake Visualizer</h1>
        <div className="controls">
          <label>
            Min magnitude:
            <input
              type="range"
              min="0"
              max="7"
              step="0.1"
              value={minMag}
              onChange={(e) => setMinMag(parseFloat(e.target.value))}
            />
            <span>{minMag}</span>
          </label>
          <button onClick={() => setShowSidebar((s) => !s)}>
            {showSidebar ? "Hide" : "Show"} list
          </button>
        </div>
      </header>

      <div className="content">
        {showSidebar && <Sidebar minMag={minMag} />}
        <main className="map-container">
          <ErrorBoundary>
            <EarthquakeMap minMag={minMag} />
          </ErrorBoundary>
        </main>
      </div>

      <footer className="app-footer">
        Data: USGS | Built for Casey (Geography student)
      </footer>
    </div>
  );
}
