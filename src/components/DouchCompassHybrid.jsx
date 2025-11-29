import React, { useState } from "react";

export default function DoughCompassHybrid() {
  const [hydration, setHydration] = useState(65);
  const [fat, setFat] = useState(5);
  const [sugar, setSugar] = useState(5);
  const [selected, setSelected] = useState("");

  // Basic baked good ratio map (will upgrade in next step)
  const categories = {
    bread: { hydration: 65, fat: 2, sugar: 2 },
    focaccia: { hydration: 80, fat: 10, sugar: 3 },
    biscuits: { hydration: 50, fat: 70, sugar: 5 },
    cinnamon_rolls: { hydration: 60, fat: 15, sugar: 15 },
    cake: { hydration: 100, fat: 80, sugar: 100 },
  };

  const panelStyle = {
    background: "#fff5e1",
    padding: "20px",
    borderRadius: "10px",
    border: "1px solid #d5c3a8",
    color: "#3a2e25",
    width: "33%",
  };

  const labelStyle = {
    marginBottom: "8px",
    display: "block",
    fontWeight: "bold",
    color: "#4a3826",
  };

  const sliderStyle = {
    width: "100%",
    marginBottom: "25px",
  };

  const handleSelectBake = (bake) => {
    setSelected(bake);
    setHydration(categories[bake].hydration);
    setFat(categories[bake].fat);
    setSugar(categories[bake].sugar);
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "#f3e7d1", // sourdough crust color
        minHeight: "100vh",
        color: "#3a2e25",
      }}
    >
      <h1>Dough Compass 3.0 — Hybrid Mode</h1>
      <p>
        Use the sliders to explore dough types OR pick a bake to auto-fill
        ratios.
      </p>

      {/* Target Mode */}
      <div style={{ marginBottom: "20px" }}>
        <label style={{ fontWeight: "bold" }}>Pick a baked good:</label>
        <select
          value={selected}
          onChange={(e) => handleSelectBake(e.target.value)}
          style={{
            marginLeft: "10px",
            padding: "5px",
            borderRadius: "6px",
            border: "1px solid #b49e82",
          }}
        >
          <option value="">-- choose --</option>
          {Object.keys(categories).map((key) => (
            <option key={key} value={key}>
              {key.replace("_", " ")}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: "flex", gap: "30px" }}>
        {/* Sliders Panel */}
        <div style={panelStyle}>
          <h2>Ratios</h2>

          <label style={labelStyle}>Hydration: {hydration}%</label>
          <input
            type="range"
            min="0"
            max="150"
            value={hydration}
            onChange={(e) => setHydration(Number(e.target.value))}
            style={sliderStyle}
          />

          <label style={labelStyle}>Fat (Enrichment): {fat}%</label>
          <input
            type="range"
            min="0"
            max="120"
            value={fat}
            onChange={(e) => setFat(Number(e.target.value))}
            style={sliderStyle}
          />

          <label style={labelStyle}>Sugar (Sweetness): {sugar}%</label>
          <input
            type="range"
            min="0"
            max="150"
            value={sugar}
            onChange={(e) => setSugar(Number(e.target.value))}
            style={sliderStyle}
          />
        </div>

        {/* Live Ratio Summary */}
        <div style={panelStyle}>
          <h2>Current Dough Profile</h2>
          <p>
            <strong>Hydration:</strong> {hydration}%
          </p>
          <p>
            <strong>Fat:</strong> {fat}%
          </p>
          <p>
            <strong>Sugar:</strong> {sugar}%
          </p>
        </div>

        {/* Discovery Mode Output */}
        <div style={panelStyle}>
          <h2>Possible Bakes</h2>
          <p>(This will update dynamically in next step)</p>
        </div>
      </div>
    </div>
  );
}
