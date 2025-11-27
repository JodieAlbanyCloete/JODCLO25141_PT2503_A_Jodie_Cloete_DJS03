import { useEffect, useState } from "react";
import "./podcast.css";

export default function App() {
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);

        const response = await fetch("https://podcast-api.netlify.app/shows");
        if (!response.ok) throw new Error("Failed to fetch podcasts");

        const data = await response.json();
        setPodcasts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData(); // runs ONLY once when component mounts
  }, []); // empty dependency array = run once

  return (
    <main className="podcast-container">
      {loading && <p>Loading podcasts…</p>}
      {error && <p>Error: {error}</p>}

      {!loading && !error && (
        <ul className="podcast-list">
          {podcasts.map((p) => (
            <li className="podcast-item" key={p.id}>
              {p.title}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
