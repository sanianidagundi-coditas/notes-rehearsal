import { useEffect, useState } from "react";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/notes").then((r) => r.json()).then(setNotes).catch(() => setError("Could not load notes"));
  }, []);

  async function addNote(e) {
    e.preventDefault();
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) return setError("Title is required");
    const note = await res.json();
    setNotes((n) => [...n, note]);
    setTitle("");
    setError("");
  }

  return (
    <main>
      <h1>Notes</h1>
      <form onSubmit={addNote}>
        <label htmlFor="title">Title</label>
        <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit">Add note</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <ul aria-label="notes">
        {notes.map((n) => <li key={n.id}>{n.title}</li>)}
      </ul>
    </main>
  );
}
