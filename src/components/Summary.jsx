import React, { useState } from "react";
import "./Sidebar.css";

function Sidebar({ earthquakes, setTimeframe, setMinMag, setSortBy }) {
  const [localTimeframe, setLocalTimeframe] = useState("day");
  const [localMinMag, setLocalMinMag] = useState(0);
  const [localSortBy, setLocalSortBy] = useState("time");
  const [showSummary, setShowSummary] = useState(false);

  const handleApply = () => {
    setTimeframe(localTimeframe);
    setMinMag(Number(localMinMag));
    setSortBy(localSortBy);
    setShowSummary(true); // show summary after button press
  };

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Filters</h2>

      <label>
        Timeframe:
        <select
          value={localTimeframe}
          onChange={(e) => setLocalTimeframe(e.target.value)}
        >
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
          value={localMinMag}
          onChange={(e) => setLocalMinMag(e.target.value)}
        />
      </label>

      <label>
        Sort By:
        <select
          value={localSortBy}
          onChange={(e) => setLocalSortBy(e.target.value)}
        >
          <option value="time">Time</option>
          <option value="mag">Magnitude</option>
        </select>
      </label>

      <button onClick={handleApply}>Show Summary</button>

      {showSummary && (
        <div className="summary">
          <h3>Summary</h3>
          {earthquakes.length > 0 ? (
            <ul>
              {earthquakes.slice(0, 5).map((eq, index) => (
                <li key={index}>
                  <strong>Mag {eq.properties.mag}</strong> –{" "}
                  {eq.properties.place} <br />
                  <small>
                    {new Date(eq.properties.time).toLocaleString()}
                  </small>
                </li>
              ))}
            </ul>
          ) : (
            <p>No earthquakes found.</p>
          )}
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
