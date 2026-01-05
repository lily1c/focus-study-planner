const API_URL = "http://127.0.0.1:5000";


export async function saveSession(session) {
  await fetch(`${API_URL}/sessions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(session),
  });
}

export async function getSessions() {
  const res = await fetch(`${API_URL}/sessions`);
  return res.json();
}

