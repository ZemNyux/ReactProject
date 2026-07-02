import { useState } from "react";
import { Play } from "lucide-react";

export function TrackListItem({ track, active, onSelect }) {
  return (
    <button className={`track-row ${active ? "active" : ""}`} onClick={() => onSelect(track)}>
      <img src={track.cover} alt={track.album} />
      <span>
        <strong>{track.title}</strong>
        <small>{track.year} / {track.album}</small>
      </span>
      <Play size={18} />
    </button>
  );
}

export function TrackList({ data }) {
  const [activeTrack, setActiveTrack] = useState(data[0]);

  return (
    <section className="music-console">
      <div className="track-list">
        {data.map((track) => (
          <TrackListItem key={track.id} track={track} active={activeTrack.id === track.id} onSelect={setActiveTrack} />
        ))}
      </div>
      <div className="player-panel">
        <img src={activeTrack.cover} alt={activeTrack.album} />
        <h3>{activeTrack.title}</h3>
        <p>{activeTrack.story}</p>
        <iframe title={activeTrack.title} src={activeTrack.embed} width="100%" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
      </div>
    </section>
  );
}
