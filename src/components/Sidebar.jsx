import React, { useState } from "react";
import "./Sidebar.css";

function Sidebar({ earthquakes, setTimeframe, setMinMag, setSortBy }) {
  const [showSummary, setShowSummary] = useState(false);

  return (
    <aside className="sidebar">
      {!showSummary ? (
        <>
          <h2 className="sidebar-title">Filters</h2>

          <label>
            Timeframe:
            <select onChange={(e) => setTimeframe(e.target.value)}>
              <option value="hour">Past Hour</option>
              <option value="day">Past Day</option>
              <option value="week">Past Week</option>
              <option value="month">Past Month</option>
            </select>
          </label>

          <label>
            Minimum Magnitude:
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              onChange={(e) => setMinMag(Number(e.target.value))}
            />
          </label>

          <label>
            Sort By:
            <select onChange={(e) => setSortBy(e.target.value)}>
              <option value="time">Most Recent</option>
              <option value="mag">Magnitude</option>
            </select>
          </label>

          <button onClick={() => setShowSummary(true)}>Show Summary</button>
        </>
      ) : (
        <>
          <h2 className="sidebar-title">Earthquake Summary</h2>
          <button onClick={() => setShowSummary(false)}>⬅ Back to Filters</button>
          <ul className="summary-list">
            {earthquakes.slice(0, 10).map((eq) => (
              <li key={eq.id}>
                <strong>Mag {eq.properties.mag.toFixed(1)}</strong> –{" "}
                {eq.properties.place}
              </li>
            ))}
          </ul>
        </>
      )}
    </aside>
  );
}

export default Sidebar;
