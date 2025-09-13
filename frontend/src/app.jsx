import { useState, useEffect } from 'react'

export default function App() {
  const [notes, setNotes] = useState([])

  // Fetch notes from backend API (adjust URL later)
  useEffect(() => {
    fetch("http://localhost:4000/api/notes")
      .then(res => res.json())
      .then(data => setNotes(data))
      .catch(() => setNotes([]))
  }, [])

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>📒 Notes App Frontend</h1>
      <p>Connected to backend at <code>http://localhost:8080/api/notes</code></p>

      <ul>
        {notes.length > 0 ? (
          notes.map((note, idx) => (
            <li key={idx}>
              <strong>{note.title}</strong>: {note.content}
            </li>
          ))
        ) : (
          <li>No notes loaded</li>
        )}
      </ul>
    </div>
  )
}
