import { useState } from "react";
import { useEffect } from "react";
import "./App.css";
import PodcastCard from "./podcasts.jsx";

function App() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadShows() {
      try {
        const res = await fetch("https://podcast-api.netlify.app/");
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await res.json();
        setShows(data);
      } catch (err) {
        console.error("Failed to load podcasts:", err);
      } finally {
        setLoading(false);
      }
    }

    loadShows();
  }, []);

  if (loading) {
    return <div>Loading shows…</div>;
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
        {shows.map((show) => (
          <PodcastCard
            key={show.id}
            id={show.id}
            title={show.title}
            image={show.image}
            description={show.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
