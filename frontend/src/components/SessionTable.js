import React from "react";

export default function SessionTable({ sessions }) {
  if (!sessions.length) return <p>No sessions logged yet.</p>;

  return (
    <table style={{
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "20px",
      fontFamily: "sans-serif",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      borderRadius: "12px",
      overflow: "hidden"
    }}>
      <thead style={{ backgroundColor: "#fff0f6" }}> {/* subtle pastel pink */}
        <tr>
          <th style={{ padding: "12px 16px", textAlign: "left" }}>Task</th>
          <th style={{ padding: "12px 16px", textAlign: "center" }}>Focus</th>
          <th style={{ padding: "12px 16px", textAlign: "center" }}>Mood</th>
          <th style={{ padding: "12px 16px", textAlign: "center" }}>Stress</th>
          <th style={{ padding: "12px 16px", textAlign: "center" }}>Time</th>
        </tr>
      </thead>
      <tbody>
        {sessions.map((s, index) => (
          <tr key={index} style={{ borderBottom: "1px solid #ffe6f0" }}> {/* soft pink divider */}
            <td style={{ padding: "12px 16px" }}>{s.task}</td>
            <td style={{ padding: "12px 16px", textAlign: "center", color: "#ff6fa1" }}>{s.focus}</td>
            <td style={{ padding: "12px 16px", textAlign: "center", color: "#888" }}>{s.mood}</td>
            <td style={{ padding: "12px 16px", textAlign: "center", color: "#aaa" }}>{s.stress}</td>
            <td style={{ padding: "12px 16px", textAlign: "center" }}>
              {new Date(s.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
