import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { spotifyImageUrl } from "../config/env";

const slides = [
];

export function Slider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((value) => (value + 1) % slides.length), 3500);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[index];
  return (
    <section className="slider">
      <button onClick={() => setIndex((index - 1 + slides.length) % slides.length)} aria-label="Previous slide"><ChevronLeft /></button>
      <div>
        <img src={slide.image} alt={slide.title} />
        <h3>{slide.title}</h3>
        <p>{slide.text}</p>
      </div>
      <button onClick={() => setIndex((index + 1) % slides.length)} aria-label="Next slide"><ChevronRight /></button>
    </section>
  );
}
