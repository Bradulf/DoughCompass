import React, { useState } from "react";

export default function DoughCompass() {
  // Ratios (all percentages relative to Flour = 100)
  const [ratios, setRatios] = useState({
    hydration: 70,
    fat: 20,
    sugar: 10,
    eggs: 5,
    leavening: 3,
    salt: 2,
  });

  // Baked good categories + ratio ranges
  const categories = {
    bread: {
      hydration: [60, 75],
      fat: [0, 5],
      sugar: [0, 5],
      eggs: [0, 0],
      leavening: [0, 2],
      salt: [1, 3],
    },
    focaccia: {
      hydration: [75, 85],
      fat: [5, 15],
      sugar: [0, 5],
      eggs: [0, 0],
      leavening: [0, 2],
      salt: [1, 3],
    },
    biscuits: {
      hydration: [40, 55],
      fat: [50, 80],
      sugar: [0, 10],
      eggs: [0, 5],
      leavening: [10, 20],
      salt: [1, 3],
    },
    cinnamon_rolls: {
      hydration: [55, 65],
      fat: [10, 20],
      sugar: [10, 20],
      eggs: [5, 15],
      leavening: [2, 6],
      salt: [1, 3],
    },
    cake: {
      hydration: [90, 130],
      fat: [70, 120],
      sugar: [80, 140],
      eggs: [50, 120],
      leavening: [5, 12],
      salt: [0, 2],
    },
    muffins: {
      hydration: [120, 150],
      fat: [10, 25],
      sugar: [20, 40],
      eggs: [5, 20],
      leavening: [5, 12],
      salt: [1, 3],
    },
  };

  // 1️⃣ Compute the distance from current ratios to a category
  const distanceToCategory = (ratios, category) => {
    let total = 0;

    for (const key in category) {
      const [min, max] = category[key];
      const value = ratios[key];

      // Outside the range? Compute distance to nearest bound
      if (value < min) total += (min - value) ** 2;
      else if (value > max) total += (value - max) ** 2;
    }

    return Math.sqrt(total);
  };

  // 2️⃣ Find nearest dough type
  const findNearestCategory = (ratios) => {
    let best = null;
    let bestDist = Infinity;

    for (const [name, ranges] of Object.entries(categories)) {
      const d = distanceToCategory(ratios, ranges);
      if (d < bestDist) {
        bestDist = d;
        best = name;
      }
    }
    return best;
  };

  const nearest = findNearestCategory(ratios);

  // 3️⃣ When user moves a slider → auto-adjust ratios toward nearest category
  const updateRatio = (key, value) => {
    const newRatios = { ...ratios, [key]: Number(value) };

    const nearestAfterMove = findNearestCategory(newRatios);
    const target = categories[nearestAfterMove];

    // Snap other sliders toward category center
    const adjusted = { ...newRatios };

    for (const k in target) {
      if (k === key) continue; // user-controlled slider stays unchanged

      const [min, max] = target[k];
      adjusted[k] = Math.round((min + max) / 2); // snap to category midpoint
    }

    setRatios(adjusted);
  };

  return (
    <div style={{ padding: 20, background: "#f3e7d1", minHeight: "100vh" }}>
      <h1>Dough Compass (Auto-Snap Mode)</h1>
      <p>Move ANY slider → see your dough shift into the nearest baked good.</p>

      <h2>Current nearest category: {nearest.replace("_", " ")}</h2>

      <div style={{ display: "flex", gap: "30px" }}>
        {/* Sliders */}
        <div
          style={{
            width: "33%",
            background: "#fff5e1",
            padding: 20,
            borderRadius: 8,
          }}
        >
          <h3>Ingredient Ratios</h3>
          {Object.keys(ratios).map((key) => (
            <div key={key} style={{ marginBottom: 20 }}>
              <label>
                {key}: {ratios[key]}%
              </label>
              <input
                type="range"
                min="0"
                max="150"
                value={ratios[key]}
                onChange={(e) => updateRatio(key, e.target.value)}
                style={{ width: "100%" }}
              />
            </div>
          ))}
        </div>

        {/* Summary */}
        <div
          style={{
            width: "33%",
            background: "#fff5e1",
            padding: 20,
            borderRadius: 8,
          }}
        >
          <h3>Dough Profile</h3>
          {Object.entries(ratios).map(([k, v]) => (
            <p key={k}>
              {k}: {v}%
            </p>
          ))}
        </div>

        {/* Live Category */}
        <div
          style={{
            width: "33%",
            background: "#fff5e1",
            padding: 20,
            borderRadius: 8,
          }}
        >
          <h3>This dough is most like:</h3>
          <h2>{nearest.replace("_", " ")}</h2>
        </div>
      </div>
    </div>
  );
}
