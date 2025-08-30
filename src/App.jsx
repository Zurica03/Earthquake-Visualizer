import React, { useState, useEffect, useMemo } from "react";
import Header from "./components/Header";
import EarthquakeMap from "./components/EarthQuakeMap";
import Sidebar from "./components/Sidebar";
import "./App.css"

function App() {
  const [timeframe, setTimeframe] = useState("day");
  const [minMag, setMinMag] = useState(0);
  const [sortBy, setSortBy] = useState("time");
  const [quakes, setQuakes] = useState([]);
  const [status, setStatus] = useState("loading");

  const feedUrl = useMemo(() => {
    const key = { hour: "all_hour", day: "all_day", week: "all_week", month: "all_month" }[timeframe];
    return `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/${key}.geojson`;
  }, [timeframe]);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(feedUrl);
        const data = await res.json();
        setQuakes(data.features || []);
        setStatus("success");
      } catch (err) {
        setStatus("error");
      }
    }
    load();
  }, [feedUrl]);

  const filteredQuakes = useMemo(() => {
    return quakes
      .filter((f) => (f.properties?.mag ?? -99) >= minMag)
      .sort((a, b) =>
        sortBy === "mag"
          ? (b.properties?.mag ?? 0) - (a.properties?.mag ?? 0)
          : (b.properties?.time ?? 0) - (a.properties?.time ?? 0)
      );
  }, [quakes, minMag, sortBy]);

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <EarthquakeMap earthquakes={filteredQuakes} status={status} />
        <Sidebar
          earthquakes={filteredQuakes}
          setTimeframe={setTimeframe}
          setMinMag={setMinMag}
          setSortBy={setSortBy}
        />
      </main>
    </div>
  );
}

export default App;
