import { useState } from "react";
import { saveSession } from "../api";

export default function StudySessionForm() {
  const [task, setTask] = useState("");
  const [focus, setFocus] = useState(3);

  const submit = async () => {
    if (!task) return; // don’t submit empty task
    await saveSession({ task, focus });
    setTask("");
  };

  return (
    <div>
      <h3>Log Study Session</h3>
      <input
        placeholder="Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <select value={focus} onChange={(e) => setFocus(Number(e.target.value))}>
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </select>
      <button onClick={submit}>Save</button>
    </div>
  );
}
