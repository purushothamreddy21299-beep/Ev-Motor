
import React, { useState } from "react";
import "./CommunitySection.css";

const stories = [
  {
    id: 1,
    image: "/images/community1.jpg",
    title: "Hear it from those who took the Roadster home",
    video: "/videos/ola1.mp4",
  },
  {
    id: 2,
    image: "/images/community2.jpg",
    title: "Thirumalesh from Bengaluru is all in on the S1",
    video: "/videos/ola2.mp4",
  },
  {
    id: 3,
    image: "/images/community3.jpg",
    title: "Gagan's already made the switch. When are you getting yours?",
    video: "/videos/ola3.mp4",
  },
];

function CommunitySection() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section className="community-section">

      <div className="community-header">
        <h2>Voices of our EV Community</h2>

        <p>
          From first rides to everyday commutes. Ola Community
          shares their electric journey.
        </p>
      </div>

      <div className="community-grid">

        {stories.map((story) => (
          <div className="community-card" key={story.id}>

            <div className="community-thumbnail">

              <img
                src={story.image}
                alt="EV Motors customer story"
              />

              <button
                className="community-play"
                onClick={() => setActiveVideo(story.video)}
                aria-label="Play customer story"
              >
                <span></span>
              </button>

            </div>

            <h3>{story.title}</h3>

          </div>
        ))}

      </div>

      {activeVideo && (
        <div
          className="community-video-modal"
          onClick={() => setActiveVideo(null)}
        >
          <button
            className="community-close"
            onClick={() => setActiveVideo(null)}
          >
            ×
          </button>

          <video
            src={activeVideo}
            controls
            autoPlay
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </section>
  );
}

export default CommunitySection;
