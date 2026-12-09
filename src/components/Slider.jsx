import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { tracks } from "../data/catalog";

const slides = tracks.map(({ title, year, album, story }) => ({
  title,
  text: `${year} · ${album}. ${story}`,
}));

export function Slider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return undefined;

    const timer = setInterval(() => setIndex((value) => (value + 1) % slides.length), 3500);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[index];
  if (!slide) return null;

  return (
    <section className="slider">
      <button onClick={() => setIndex((index - 1 + slides.length) % slides.length)} aria-label="Previous slide"><ChevronLeft /></button>
      <div>
        <h3>{slide.title}</h3>
        <p>{slide.text}</p>
      </div>
      <button onClick={() => setIndex((index + 1) % slides.length)} aria-label="Next slide"><ChevronRight /></button>
    </section>
  );
}
