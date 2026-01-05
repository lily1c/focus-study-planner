import { useEffect, useState } from "react";
import { getSessions } from "../api";

export default function SessionList() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    getSessions().then(setSessions);
  }, []);

  return (
    <div>
      <h3>Sessions</h3>
      <ul>
        {sessions.map((s, i) => (
          <li key={i}>
            {s.task} — focus {s.focus}
          </li>
        ))}
      </ul>
    </div>
  );
}
