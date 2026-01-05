import React, { useState, useEffect } from "react";
import FocusChart from "./FocusChart";
import Questionnaire from "./Questionnaire";
import SessionForm from "./components/SessionForm";
import SessionTable from "./components/SessionTable";

export default function App() {
  const [sessions, setSessions] = useState([]);
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);

  // Check questionnaire completion
  useEffect(() => {
    const completed = localStorage.getItem("questionnaireCompleted");
    if (!completed) setShowQuestionnaire(true);
  }, []);

  // Fetch sessions from backend (or empty fallback)
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/sessions");
        if (!res.ok) throw new Error("Failed to fetch sessions");
        const data = await res.json();
        setSessions(data);
      } catch (err) {
        console.error(err);
        setSessions([]);
      }
    };
    fetchSessions();
  }, []);

  const handleQuestionnaireSubmit = (answers) => {
    localStorage.setItem("questionnaireCompleted", "true");
    setShowQuestionnaire(false);
    console.log("Questionnaire answers:", answers);
  };

  const handleAddSession = (session) => {
    setSessions([...sessions, session]);
    // Optional: send POST to backend here
  };

  return (
    <div className="container" style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      {showQuestionnaire ? (
        <Questionnaire onSubmit={handleQuestionnaireSubmit} />
      ) : (
        <>
          <SessionForm onAdd={handleAddSession} />
          <FocusChart sessions={sessions} />
          <SessionTable sessions={sessions} />
        </>
      )}
    </div>
  );
}
