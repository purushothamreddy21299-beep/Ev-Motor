import { useEffect, useRef, useState } from "react";
import "./EVVideoGallery.css";

const videos = [
  { src: "/videos/ola2.mp4", label: "EV story" },
  { src: "/videos/ola1.mp4", label: "Electric auto" },
  { src: "/videos/ola3.mp4", label: "EV autos" },
  { src: "/videos/ola4.mp4", label: "EV service" },
];

export default function EVVideoGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRefs = useRef([]);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index === activeIndex && isPlaying) {
        video.play().catch(() => setIsPlaying(false));
      } else {
        video.pause();
      }
    });
  }, [activeIndex, isPlaying]);

  function handleVideoClick(index) {
    if (index === activeIndex) {
      setIsPlaying((playing) => !playing);
    } else {
      setActiveIndex(index);
      setIsPlaying(true);
    }
  }

  return (
    
    <section className="ev-video-gallery" aria-label="EV Motors videos">
      <div className="hello">The difference is electric</div>
      <div className="hello2">a high-density battery pack that extends the driving range by 30% while cutting fast-charging times nearly in half</div>      
      <div className="ev-video-gallery__viewport">
        <div className="ev-video-gallery__grid">
          {videos.map((video, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                className={`ev-video-card${isActive ? " is-active" : ""}`}
                type="button"
                key={video.src}
                onClick={() => handleVideoClick(index)}
                aria-label={
                  isActive && isPlaying
                    ? `Pause ${video.label}`
                    : `Play ${video.label}`
                }
              >
                <video
                  ref={(element) => {
                    videoRefs.current[index] = element;
                  }}
                  src={video.src}
                  muted
                  playsInline
                  preload="metadata"
                  onEnded={() => {
                    if (isActive) setIsPlaying(false);
                  }}
                  aria-hidden="true"
                />

                <span className="ev-video-card__play" aria-hidden="true">
                  {isActive && isPlaying ? "Ⅱ" : "▶"}
                </span>
              </button>
              
            );
          })}
        </div>
      </div>
     
    </section>
  );
}