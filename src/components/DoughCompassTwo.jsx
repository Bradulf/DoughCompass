import React, { useState } from "react";

const categories = {
  bread: {
    hydration: 0.7,
    fat: 0.02,
    sugar: 0.02,
    eggs: 0,
    leavening: 0.015,
    salt: 0.02,
  },
  focaccia: {
    hydration: 0.8,
    fat: 0.1,
    sugar: 0.03,
    eggs: 0,
    leavening: 0.015,
    salt: 0.02,
  },
  biscuits: {
    hydration: 0.5,
    fat: 0.7,
    sugar: 0.05,
    eggs: 0.05,
    leavening: 0.12,
    salt: 0.02,
  },
  cinnamon_rolls: {
    hydration: 0.6,
    fat: 0.15,
    sugar: 0.15,
    eggs: 0.1,
    leavening: 0.03,
    salt: 0.02,
  },
};

export default function DoughCompass() {
  const [flour, setFlour] = useState(200); // grams
  const [selected, setSelected] = useState("cinnamon_rolls");

  const recipe = categories[selected];

  const computeIngredient = (percent) => (flour * percent).toFixed(1);

  return (
    <div style={{ padding: 20, background: "#f3e7d1", minHeight: "100vh" }}>
      <h1>Dough Compass 2.0</h1>
      <p>Enter your flour amount and choose what you want to bake.</p>

      <div style={{ marginBottom: 20 }}>
        <label>Flour (grams): {flour}</label>
        <input
          type="range"
          min="100"
          max="1000"
          step="10"
          value={flour}
          onChange={(e) => setFlour(Number(e.target.value))}
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ marginBottom: 20 }}>
        <label>Choose a bake:</label>
        <select value={selected} onChange={(e) => setSelected(e.target.value)}>
          {Object.keys(categories).map((key) => (
            <option key={key} value={key}>
              {key.replace("_", " ")}
            </option>
          ))}
        </select>
      </div>

      <h2>Ingredients for {selected.replace("_", " ")}</h2>
      <ul>
        <li>Water/Milk: {computeIngredient(recipe.hydration)} g</li>
        <li>Fat (Butter/Oil): {computeIngredient(recipe.fat)} g</li>
        <li>Sugar: {computeIngredient(recipe.sugar)} g</li>
        <li>Eggs: {computeIngredient(recipe.eggs)} g</li>
        <li>
          Leavening (yeast/baking powder): {computeIngredient(recipe.leavening)}{" "}
          g
        </li>
        <li>Salt: {computeIngredient(recipe.salt)} g</li>
      </ul>
    </div>
  );
}
