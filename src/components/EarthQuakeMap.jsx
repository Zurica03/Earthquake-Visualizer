// EarthquakeMap.js
import React, { useEffect, useState, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./EarthquakeMap.css";

// ✅ Function to decide color based on magnitude
function getColor(mag) {
  return mag < 3 ? "#4CAF50" : mag < 5 ? "#FFC107" : "#F44336";
}

// ✅ Legend component
function Legend() {
  const map = useMap();

  useEffect(() => {
    const legend = L.control({ position: "bottomright" });

    legend.onAdd = () => {
      const div = L.DomUtil.create("div", "legend");
      div.innerHTML = `
        <h4>Magnitude</h4>
        <i style="background: #4CAF50"></i> < 3<br>
        <i style="background: #FFC107"></i> 3 - 5<br>
        <i style="background: #F44336"></i> ≥ 5<br>
      `;
      return div;
    };

    legend.addTo(map);
    return () => {
      map.removeControl(legend);
    };
  }, [map]);

  return null;
}

function EarthquakeMap({ earthquakes }) {
  return (
    <div className="map-container">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {earthquakes.map((eq, idx) => {
          const [lon, lat, depth] = eq.geometry.coordinates;
          const mag = eq.properties.mag;
          const place = eq.properties.place;
          const color = getColor(mag);

          return (
            <CircleMarker
              key={idx}
              center={[lat, lon]}
              radius={mag * 2}
              pathOptions={{
                color,
                fillColor: color,
                fillOpacity: 0.6,
              }}
            >
              <Popup>
                <div className="popup-content">
                  <div
                    className="popup-magnitude"
                    style={{ backgroundColor: color }}
                  >
                    Magnitude: {mag.toFixed(1)}
                  </div>
                  <div className="popup-text">
                    📍 <b>Location:</b> {place}
                    <br />
                    🌐 <b>Depth:</b> {depth.toFixed(1)} km
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}

        {/* ✅ Legend added here */}
        <Legend />
      </MapContainer>
    </div>
  );
}

export default EarthquakeMap;
