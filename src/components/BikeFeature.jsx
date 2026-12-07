import { useEffect, useRef, useState } from "react";
import "./BikeFeature.css";

const heading = "Five-Minute Charging Breakthrough";

const details = [
  "The battery charged from 10% to 50% in just five minutes.",
  "It reached 70% in a little over nine minutes and 80% in about 12 minutes.",
  "This was achieved using air cooling instead of the liquid cooling systems typically used for high-speed charging in larger electric vehicles.",
];

export default function BikeFeature({direction = "left",imageSrc="/images/fast-charge-bike.jpg",heading="",details=[],}) {
  const sectionRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [typedHeading, setTypedHeading] = useState("");
  const [typedLines, setTypedLines] = useState([]);

  // Start the animation when the section scrolls into view.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect(); // Play the animation once.
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Type the heading and details after the user reaches the section.
  useEffect(() => {
    if (!hasStarted) return;

    let headingIndex = 0;
    let lineIndex = 0;
    let characterIndex = 0;

    const timer = window.setInterval(() => {
      if (headingIndex < heading.length) {
        setTypedHeading(heading.slice(0, headingIndex + 1));
        headingIndex += 1;
        return;
      }

      if (lineIndex < details.length) {
        const currentLine = details[lineIndex];
        const nextLines = [...details.slice(0, lineIndex)];
        nextLines.push(currentLine.slice(0, characterIndex + 1));
        setTypedLines(nextLines);

        characterIndex += 1;

        if (characterIndex >= currentLine.length) {
          lineIndex += 1;
          characterIndex = 0;
        }
      } else {
        window.clearInterval(timer);
      }
    }, 28);

    return () => window.clearInterval(timer);
  }, [hasStarted]);

  return (
    <section
      className={`bike-feature bike-feature--from-${direction} ${hasStarted ? "is-active" : ""}`}
      ref={sectionRef}
    >
      <div className="bike-feature__image">
        <img
          src={imageSrc}
          alt="Electric motorcycle shown from the side"
        />
      </div>

      <div className="bike-feature__content">
        <p className="bike-feature__eyebrow">EV MOTORCYCLES · TECHNOLOGY</p>

        <h2>
          {typedHeading}
          {/* {hasStarted && <span className="typing-cursor" />} */}
        </h2>

        <div className="bike-feature__details" aria-live="polite">
          {typedLines.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </div>
    </section>
  );
}