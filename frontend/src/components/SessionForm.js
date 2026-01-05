import React, { useState } from "react";

export default function SessionForm({ onAdd }) {
  const [task, setTask] = useState("");
  const [focus, setFocus] = useState(5);
  const [mood, setMood] = useState(5);
  const [stress, setStress] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task) return;
    const newSession = {
      task,
      focus,
      mood,
      stress,
      timestamp: new Date().toISOString()
    };
    onAdd(newSession);
    setTask("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: "20px",
        padding: "16px",
        borderRadius: "12px",
        backgroundColor: "#fff0f6", // soft pastel pink
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
      }}
    >
      <input
        type="text"
        placeholder="Task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={{
          width: "100%",
          padding: "10px 12px",
          marginBottom: "12px",
          borderRadius: "8px",
          border: "1px solid #ffccdd"
        }}
      />
      <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
        <input
          type="number"
          min="0"
          max="10"
          value={focus}
          onChange={(e) => setFocus(e.target.value)}
          placeholder="Focus"
          style={{
            flex: 1,
            padding: "10px 12px",
            borderRadius: "8px",
            border: "1px solid #ffccdd"
          }}
        />
        <input
          type="number"
          min="0"
          max="10"
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          placeholder="Mood"
          style={{
            flex: 1,
            padding: "10px 12px",
            borderRadius: "8px",
            border: "1px solid #ffccdd"
          }}
        />
        <input
          type="number"
          min="0"
          max="10"
          value={stress}
          onChange={(e) => setStress(e.target.value)}
          placeholder="Stress"
          style={{
            flex: 1,
            padding: "10px 12px",
            borderRadius: "8px",
            border: "1px solid #ffccdd"
          }}
        />
      </div>
      <button
        type="submit"
        style={{
          backgroundColor: "#ff6fa1",
          color: "#fff",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Add Session
      </button>
    </form>
  );
}
