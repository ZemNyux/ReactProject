import { useRef, useState } from "react";
import { Info, Skull } from "lucide-react";
import { timeline, tracks, concerts } from "../data/catalog";
import { InfoDialog } from "../components/InfoDialog";
import { Slider } from "../components/Slider";
import { TrackList } from "../components/TrackList";
import { DangerQuote } from "../components/DangerQuote";
import { ENV } from "../config/env";

export function Home() {
  const [open, setOpen] = useState(false);
  const musicRef = useRef(null);

  return (
    <>
        <div className="hero-content">
          <p className="eyebrow">New York trap metal archive</p>
          <h1>CITY MORGUE</h1>
          <p>ZillaKami and SosMula turned underground rap into a distorted, bloody, punk-rap collision: loud beats, shouted hooks, torn streetwear and videos that felt like found footage from a riot.</p>
          <div className="hero-actions">
            <button onClick={() => musicRef.current?.scrollIntoView({ behavior: "smooth" })}><Skull /> Play tracks</button>
            <button className="ghost" onClick={() => setOpen(true)}><Info /> About the sound</button>
          </div>
        </div>
      </section>
      <Slider />
      <section className="section">
        <h2>Biography: start to split</h2>
        <div className="timeline">
          {timeline.map(([year, text]) => (
            <article key={year}><strong>{year}</strong><p>{text}</p></article>
          ))}
        </div>
        <p className="note">Sources used for facts: City Morgue official site/store, Spotify pages, public discography listings and current public summaries. The split is represented as inactivity and separate solo focus rather than a formal farewell statement.</p>
      </section>
      <section className="section" ref={musicRef}>
        <h2>Tracks, stories and album covers</h2>
        <TrackList data={tracks} />
      </section>
      <section className="section split">
        <div>
          <h2>Lyrics and themes</h2>
          <p>The duo's writing is confrontational: aggression, street conflict, death imagery, mental pressure, drugs, distrust, anti-hero confidence and mosh-pit release. ZillaKami often brings scraped melody and raw screams; SosMula pushes ad-libs, flexes and grimy punch lines.</p>
          <DangerQuote>Trap metal, punk shock and street rap pressure in one project.</DangerQuote>
        </div>
        <div>
          <h2>Concerts</h2>
          <ul className="concerts">{concerts.map((show) => <li key={show}>{show}</li>)}</ul>
        </div>
      </section>
      <InfoDialog open={open} onClose={() => setOpen(false)} />
    </>

  );
}
