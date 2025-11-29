import React, { useState } from "react";

/* ---------------------------------------------------
   🍞 DOUGH COMPASS 3.1 — HYBRID MODE
   Brad’s baking ratio engine w/ cups+grams hybrid UI
--------------------------------------------------- */

// Conversion helpers
const CUPS_TO_GRAMS = 120; // 1 cup KA AP flour = 120g
const round = (num, dec = 2) => Number(num.toFixed(dec));

// Cozy conversions (grams → cups/tbsp/tsp)
function gramsToCupsAndSpoons(grams) {
  if (grams <= 0) return "0";

  // 1 cup water = 240g
  const cup = grams / 240;

  if (cup >= 0.25) {
    return `~${round(cup, 2)} cup`;
  }

  // tbsp = 15g (approx)
  const tbsp = grams / 15;
  if (tbsp >= 1) return `~${round(tbsp)} tbsp`;

  // tsp = 5g
  const tsp = grams / 5;
  return `~${round(tsp)} tsp`;
}

// Main baked good categories
const bakedGoods = {
  breads: {
    label: "BREADS",
    items: {
      bread: { hydration: 65, fat: 2, sugar: 2, salt: 2, yeast: 1.5 },
      focaccia: { hydration: 80, fat: 10, sugar: 3, salt: 2.2, yeast: 1.8 },
      pizza_dough: { hydration: 65, fat: 2, sugar: 1, salt: 2.5, yeast: 1.2 },
      flatbread: { hydration: 58, fat: 5, sugar: 2, salt: 1.8, yeast: 1 },
    },
  },

  enriched: {
    label: "ENRICHED DOUGHS",
    items: {
      biscuits: { hydration: 50, fat: 70, sugar: 5, salt: 2, yeast: 0 }, // uses baking powder later
      cinnamon_rolls: {
        hydration: 60,
        fat: 15,
        sugar: 15,
        salt: 1.5,
        yeast: 2.5,
      },
    },
  },

  sweets: {
    label: "SWEET BAKES",
    items: {
      cake: { hydration: 100, fat: 80, sugar: 100, salt: 1.2, yeast: 0 },
      muffins: { hydration: 90, fat: 30, sugar: 50, salt: 1.5, yeast: 0 },
      pancakes: { hydration: 130, fat: 20, sugar: 20, salt: 1.2, yeast: 0 },
    },
  },

  pastry: {
    label: "PASTRY & FAT-FORWARD",
    items: {
      pastry_dough: { hydration: 50, fat: 80, sugar: 5, salt: 2, yeast: 0 },
      pie_dough: { hydration: 40, fat: 90, sugar: 2, salt: 2, yeast: 0 },
      tortillas: { hydration: 60, fat: 10, sugar: 1, salt: 2, yeast: 0 },
    },
  },
};

// Score function — find closest baked goods
function scoreMatch(h, f, s, target) {
  const dh = Math.abs(h - target.hydration);
  const df = Math.abs(f - target.fat);
  const ds = Math.abs(s - target.sugar);

  // Lower distance = better match → convert to score (0–1)
  const dist = dh + df + ds;
  return 1 / (1 + dist / 20);
}

/* ---------------------------------------------------
   🍞 MAIN COMPONENT
--------------------------------------------------- */
export default function DoughCompass() {
  // Sliders
  const [cups, setCups] = useState(2); // flour in cups
  const [hydration, setHydration] = useState(65);
  const [fat, setFat] = useState(5);
  const [sugar, setSugar] = useState(5);

  // Dropdown selection
  const [selected, setSelected] = useState("");

  const flourGrams = cups * CUPS_TO_GRAMS;

  // Auto-fill sliders when selecting a bake
  const handleSelect = (key) => {
    if (!key) return;
    setSelected(key);

    // find matching item
    for (let cat in bakedGoods) {
      if (bakedGoods[cat].items[key]) {
        const r = bakedGoods[cat].items[key];
        setHydration(r.hydration);
        setFat(r.fat);
        setSugar(r.sugar);
      }
    }
  };

  // Discovery: rank matches
  const ranked = [];
  for (let cat in bakedGoods) {
    for (let key in bakedGoods[cat].items) {
      const r = bakedGoods[cat].items[key];
      const score = scoreMatch(hydration, fat, sugar, r);
      ranked.push({ key, score });
    }
  }
  ranked.sort((a, b) => b.score - a.score);
  const topMatches = ranked.slice(0, 3);

  // Ingredients based on ratios
  function ingredientList() {
    if (!selected) return null;

    // find the recipe ratios
    let ratios = null;
    for (let cat in bakedGoods) {
      if (bakedGoods[cat].items[selected]) {
        ratios = bakedGoods[cat].items[selected];
      }
    }
    if (!ratios) return null;

    // compute grams
    const water = (ratios.hydration / 100) * flourGrams;
    const fatg = (ratios.fat / 100) * flourGrams;
    const sugarg = (ratios.sugar / 100) * flourGrams;
    const salt = (ratios.salt / 100) * flourGrams;
    const yeast = ratios.yeast ? (ratios.yeast / 100) * flourGrams : 0;

    return (
      <div style={{ marginTop: "15px" }}>
        <h3>Recipe Ingredients</h3>
        <p>
          <strong>Flour:</strong> {flourGrams}g • {cups} cups
        </p>
        <p>
          <strong>Water:</strong> {round(water)}g •{" "}
          {gramsToCupsAndSpoons(water)}
        </p>
        <p>
          <strong>Fat:</strong> {round(fatg)}g • {gramsToCupsAndSpoons(fatg)}
        </p>
        <p>
          <strong>Sugar:</strong> {round(sugarg)}g •{" "}
          {gramsToCupsAndSpoons(sugarg)}
        </p>
        <p>
          <strong>Salt:</strong> {round(salt)}g • {gramsToCupsAndSpoons(salt)}
        </p>
        {yeast > 0 && (
          <p>
            <strong>Yeast:</strong> {round(yeast)}g •{" "}
            {gramsToCupsAndSpoons(yeast)}
          </p>
        )}
      </div>
    );
  }

  /* ---------------------------------------------------
     ⭐ UI STYLING
  --------------------------------------------------- */
  const panel = {
    background: "#fff5e1",
    padding: "20px",
    borderRadius: "10px",
    border: "1px solid #d5c3a8",
    color: "#3a2e25",
    width: "33%",
  };

  const label = { fontWeight: "bold", marginBottom: "6px" };

  return (
    <div
      style={{
        padding: "30px",
        background: "#f3e7d1",
        minHeight: "100vh",
        color: "#3a2e25",
      }}
    >
      <h1>Dough Compass 3.1 — Hybrid Mode</h1>
      <p>Slide ratios or pick a baked good. Output updates live.</p>

      {/* SELECTOR */}
      <label style={label}>Pick a baked good:</label>
      <select
        value={selected}
        onChange={(e) => handleSelect(e.target.value)}
        style={{
          padding: "8px",
          borderRadius: "8px",
          border: "1px solid #b49e82",
          marginBottom: "20px",
        }}
      >
        <option value="">— choose —</option>

        {Object.keys(bakedGoods).map((cat) => (
          <optgroup
            key={cat}
            label={bakedGoods[cat].label}
            style={{ fontWeight: "bold", fontSize: "1.1em" }}
          >
            {Object.keys(bakedGoods[cat].items).map((key) => (
              <option key={key} value={key} style={{ paddingLeft: "10px" }}>
                {"   " + key.replace("_", " ")}
              </option>
            ))}
          </optgroup>
        ))}
      </select>

      <div style={{ display: "flex", gap: "25px" }}>
        {/* SLIDERS */}
        <div style={panel}>
          <h2>Ratios</h2>

          {/* FLOUR */}
          <label style={label}>Flour: {cups} cups</label>
          <input
            type="range"
            min="0.5"
            max="6"
            step="0.25"
            value={cups}
            onChange={(e) => setCups(parseFloat(e.target.value))}
            style={{ width: "100%", marginBottom: "20px" }}
          />

          <label style={label}>Hydration: {hydration}%</label>
          <input
            type="range"
            min="0"
            max="150"
            value={hydration}
            onChange={(e) => setHydration(Number(e.target.value))}
            style={{ width: "100%", marginBottom: "20px" }}
          />

          <label style={label}>Fat: {fat}%</label>
          <input
            type="range"
            min="0"
            max="120"
            value={fat}
            onChange={(e) => setFat(Number(e.target.value))}
            style={{ width: "100%", marginBottom: "20px" }}
          />

          <label style={label}>Sugar: {sugar}%</label>
          <input
            type="range"
            min="0"
            max="150"
            value={sugar}
            onChange={(e) => setSugar(Number(e.target.value))}
            style={{ width: "100%", marginBottom: "20px" }}
          />
        </div>

        {/* CURRENT PROFILE */}
        <div style={panel}>
          <h2>Current Dough</h2>
          <p>Hydration: {hydration}%</p>
          <p>Fat: {fat}%</p>
          <p>Sugar: {sugar}%</p>

          <h3 style={{ marginTop: "20px" }}>Top Matches:</h3>
          {topMatches.map((m) => (
            <p key={m.key}>
              {m.key.replace("_", " ")} — {(m.score * 100).toFixed(0)}%
            </p>
          ))}
        </div>

        {/* INGREDIENT OUTPUT */}
        <div style={panel}>
          <h2>Ingredients</h2>
          {ingredientList()}
        </div>
      </div>
    </div>
  );
}
