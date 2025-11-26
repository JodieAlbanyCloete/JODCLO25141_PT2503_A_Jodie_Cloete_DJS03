import "./podcast.css";

export default function PodcastCard({ title, image, description, seasons }) {
  return (
    <div className="podcast-card">
      {image && <img src={image} alt={title} className="podcast-image" />}
      <div className="podcast-info">
        <h3 className="podcast-title">{title}</h3>
        {description && (
          <p className="podcast-description">{description.slice(0, 100)}…</p>
        )}
        {seasons && <p className="podcast-seasons">Seasons: {seasons}</p>}
      </div>
    </div>
  );
}
