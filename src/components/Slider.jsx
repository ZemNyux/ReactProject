import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { title: "ZillaKami", text: "Harsh screams, damaged melody, punk and metal instincts.", image: "https://i.scdn.co/image/ab6761610000e5eb27cc51a22d17f50524eca1c9" },
  { title: "SosMula", text: "Sleazy ad-libs, street-rap bite and high-voltage hooks.", image: "https://i.scdn.co/image/ab6761610000e5eb9708e7b4f229aaf661b4e404" },
  { title: "City Morgue", text: "A New York duo that made trap metal feel like a riot siren.", image: "https://i.scdn.co/image/ab6761610000e5eb108f42f9b67fd95b6fe92f5b" },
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
