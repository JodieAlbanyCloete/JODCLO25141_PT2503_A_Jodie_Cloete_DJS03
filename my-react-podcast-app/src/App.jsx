import { useEffect, useState } from "react";
import Header from "./Header.jsx";
import "./podcast.css";
import "./header.css";

export default function App() {
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const DateUtils = {
    format(dateStr) {
      const date = new Date(dateStr);
      return `Updated ${date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })}`;
    },
  };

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
    <>
      <Header />

      <main className="podcast-container">
        {loading && <p>Loading podcasts…</p>}
        {error && <p>Error: {error}</p>}

        {!loading && !error && (
          <ul className="podcast-list">
            {podcasts.map((p) => (
              <li className="podcast-item" key={p.id}>
                <h3 className="podcast-title">{p.title}</h3>
                {p.image && (
                  <img src={p.image} alt={p.title} className="podcast-image" />
                )}
                <p className="podcast-seasons">{p.seasons}</p>
                <p classsName="podcast-genres">{p.genres}</p>
                <p>{DateUtils.format(p.updated)}</p>
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
