import React, { useState } from "react";

export default function Questionnaire({ onSubmit }) {
  const [timeOfDay, setTimeOfDay] = useState("morning");
  const [focusLength, setFocusLength] = useState(30);
  const [env, setEnv] = useState("quiet");
  const [sleep, setSleep] = useState(8);

  const handleSubmit = async () => {
    const data = { timeOfDay, focusLength, env, sleep };

    try {
      const res = await fetch("http://127.0.0.1:5000/preferences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        localStorage.setItem("questionnaireCompleted", "true");
        onSubmit(data);
      } else {
        console.error("Failed to save preferences");
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

  return (
    <div className="questionnaire-overlay">
      <div className="questionnaire-card">
        <h2>Welcome! Let's find your focus pattern</h2>

        <label>
          Most focused time of day:
          <select value={timeOfDay} onChange={(e) => setTimeOfDay(e.target.value)}>
            <option value="morning">Morning</option>
            <option value="afternoon">Afternoon</option>
            <option value="evening">Evening</option>
            <option value="night">Night</option>
          </select>
        </label>

        <label>
          Focus span (minutes):
          <input
            type="number"
            value={focusLength}
            onChange={(e) => setFocusLength(e.target.value)}
          />
        </label>

        <label>
          Preferred environment:
          <select value={env} onChange={(e) => setEnv(e.target.value)}>
            <option value="quiet">Quiet</option>
            <option value="music">Music</option>
            <option value="coffee-shop">Coffee shop</option>
          </select>
        </label>

        <label>
          Average sleep hours:
          <input
            type="number"
            value={sleep}
            onChange={(e) => setSleep(e.target.value)}
          />
        </label>

        <button onClick={handleSubmit}>Save Preferences</button>
      </div>
    </div>
  );
}
