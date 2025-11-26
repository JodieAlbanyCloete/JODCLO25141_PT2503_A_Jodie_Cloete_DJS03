import { useState } from "react";
import { useEffect } from "react";
import "./App.css";
import PodcastCard from "./podcasts.jsx";

function App() {
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPodcasts() {
      try {
        const res = await fetch("https://podcast-api.netlify.app/");
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await res.json();
        setPodcasts(data);
      } catch (err) {
        console.error("Failed to load podcasts:", err);
      } finally {
        setLoading(false);
      }
    }

    loadPodcasts();
  }, []);

  if (loading) {
    return <div>Loading podcasts…</div>;
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Podcasts</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: "1rem",
        }}
      >
        {podcasts.map((podcasts) => (
          <PodcastCard
            key={podcasts.id}
            id={podcasts.id}
            title={podcasts.title}
            image={podcasts.image}
            description={podcasts.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
