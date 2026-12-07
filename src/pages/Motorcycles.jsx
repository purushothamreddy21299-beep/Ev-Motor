

import { useRef, useState } from "react";
// import "./Home.css";
import "./Motorcycles.css";

const bikes = [
  {
    name: "Yamaha MT-09",
    category: "Hyper naked",
    image: "/assets/yamaha.jpg",
    model: "/assets/yamaha/source/yamaha.glb",
    range: "320 km",
    power: "87.5 kW",
  },
  {
    name: "Harley-Davidson",
    category: "Custom cruiser",
    image: "/assets/harley-white.jpg",
    model: "/assets/harley-white/source/veitis.glb",
    range: "260 km",
    power: "70 kW",
  },
  {
    name: "Veitis EV-Twin",
    category: "Electric classic",
    image: "/assets/veitis.jpg",
    model: "/assets/veitis/source1/suzuki.glb",
    range: "180 km",
    power: "40 kW",
  },
  {
    name: "Ducati Streetfighter",
    category: "Performance naked",
    image: "/assets/ducati.jpg",
    model: "/assets/ducati/source/ducati.glb",
    range: "240 km",
    power: "153 kW",
  },
  {
    name: "Harley 883",
    category: "Urban classic",
    image: "/assets/harley-orange.jpg",
    model: "/assets/harley-orange/source/harley-orange.glb",
    range: "220 km",
    power: "50 kW",
  },
];

const motorcycles = [
  {
    id: 1,
    name: "Volt Racer X",
    category: "Sport",
    description: "A bold electric ride designed for spirited journeys.",
    range: "180 km*",
    topSpeed: "110 km/h*",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1400&q=85",
    alt: "Orange and black electric motorcycle",
  },
  {
    id: 2,
    name: "Urban Pulse",
    category: "Urban",
    description: "A comfortable, modern motorcycle for everyday rides.",
    range: "150 km*",
    topSpeed: "95 km/h*",
    image:
      "https://images.unsplash.com/photo-1756045596846-2419657d496d?auto=format&fit=crop&w=1400&q=85",
    alt: "Modern electric motorcycle in a city setting",
  },
  {
    id: 3,
    name: "Trail Spark",
    category: "Adventure",
    description: "Ready for longer routes and new places to explore.",
    range: "200 km*",
    topSpeed: "100 km/h*",
    image:
      "https://images.unsplash.com/photo-1744365931293-8d95886cc60d?auto=format&fit=crop&w=1400&q=85",
    alt: "Electric motorcycle beside a scenic route",
  },
];

const categories = ["All", "Sport", "Urban", "Adventure"];

function BikeCardsCarousel({ onSelectBike }) {
  const trackRef = useRef(null);

  function moveCards(direction) {
    const track = trackRef.current;
    const card = track?.querySelector(".product-card");

    if (!track || !card) return;

    const gap = parseFloat(getComputedStyle(track).gap) || 0;

    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  }

  return (
    <section className="product-carousel scroll-reveal" id="bike-collection">
      <div className="product-carousel-heading">
        <div>
          <p>EV MOTORS COLLECTION</p>
          <h2>Find your next ride.</h2>
        </div>

        <div className="product-carousel-arrows">
          <button
            type="button"
            aria-label="Previous bike"
            onClick={() => moveCards(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next bike"
            onClick={() => moveCards(1)}
          >
            →
          </button>
        </div>
      </div>

      <div className="product-carousel-track" ref={trackRef}>
        {bikes.map((bike, index) => (
          <article
            className="product-card scroll-reveal"
            key={bike.name}
            style={{ "--reveal-delay": `${index * 120}ms` }}
          >
            <div className="product-card-image">
              <img src={bike.image} alt={bike.name} loading="lazy" />
              <span className="bike-card-number">0{index + 1}</span>
            </div>

            <div className="product-card-info">
              <span className="product-card-label">{bike.category}</span>
              <h3>{bike.name}</h3>
              <p>
                {bike.range} range <span aria-hidden="true">·</span>{" "}
                {bike.power}
              </p>

              <button
                type="button"
                className="product-card-link bike-360-button"
                onClick={() => onSelectBike(bike)}
              >
                Explore in 360° <span aria-hidden="true">↗</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Motorcycles() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedBike, setSelectedBike] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const visibleMotorcycles =
    activeCategory === "All"
      ? motorcycles
      : motorcycles.filter((bike) => bike.category === activeCategory);

  function openViewer(bike) {
    setSelectedBike(bike);
    setIsLoading(true);

    window.setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  }

  function closeViewer() {
    setSelectedBike(null);
    setIsLoading(false);
  }

  return (
    <main className="motorcycles-page">
      {/* Hero section kept as provided */}
      <section className="motorcycles-hero">
        <div className="motorcycles-hero__content">
          <p className="motorcycles-eyebrow"> 
            EV MOTORS · ELECTRIC MOTORCYCLES
          </p>
          {/* <h1>Find your next electric ride.</h1> */}
          {/* <p>
            Explore motorcycles made for everyday journeys, open roads, and
            everything in between.
          </p>
          <a className="motorcycles-button" href="#bike-collection">
            Explore motorcycles <span aria-hidden="true">↓</span>
          </a> */}
        </div>
      </section>

      {/* Home page five-bike section and its 360° viewer */}
      <BikeCardsCarousel onSelectBike={openViewer} />

      {/* Original three motorcycle cards */}
      <section className="motorcycle-list" id="motorcycle-list">
        <div className="motorcycle-list__heading">
          <div>
            <p className="motorcycles-eyebrow">THE LINEUP</p>
            <h2>Electric motorcycles</h2>
          </div>

          <div className="motorcycle-filters" aria-label="Filter motorcycles">
            {categories.map((category) => (
              <button
                className={
                  activeCategory === category
                    ? "motorcycle-filter is-active"
                    : "motorcycle-filter"
                }
                type="button"
                key={category}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="motorcycle-grid">
          {visibleMotorcycles.map((bike) => (
            <article className="motorcycle-card" key={bike.id}>
              <div className="motorcycle-card__image-wrap">
                <img
                  className="motorcycle-card__image"
                  src={bike.image}
                  alt={bike.alt}
                  loading="lazy"
                />
                <span className="motorcycle-card__category">
                  {bike.category}
                </span>
              </div>

              <div className="motorcycle-card__content">
                <h3>{bike.name}</h3>
                <p className="motorcycle-card__description">
                  {bike.description}
                </p>

                <div className="motorcycle-card__specs">
                  <div>
                    <span>Sample range</span>
                    <strong>{bike.range}</strong>
                  </div>
                  <div>
                    <span>Sample top speed</span>
                    <strong>{bike.topSpeed}</strong>
                  </div>
                </div>

                {/* <a className="motorcycle-card__button"
                  href="/?page=motorcycle360">
                  Configure in 360° <span aria-hidden="true">↗</span>
                </a> */}
              </div>
            </article>
          ))}
        </div>

        <p className="motorcycle-note">
          *Sample specifications for the design. Replace these with verified
          details for each motorcycle.
        </p>
      </section>

      <section
        className="motorcycle-guide"
        aria-labelledby="motorcycle-guide-title"
      >
        <div className="motorcycle-guide__intro">
          <p className="motorcycles-eyebrow">BEFORE YOU CHOOSE</p>
          <h2 id="motorcycle-guide-title">
            Choose a bike for your kind of ride.
          </h2>
          <p>
            Think about your usual routes and charging options, then compare
            the motorcycles above to find a good fit.
          </p>
        </div>

        <div className="motorcycle-guide__grid">
          <article className="motorcycle-guide__card">
            <span>01</span>
            <h3>Everyday journeys</h3>
            <p>
              Consider your typical daily distance, riding position, and where
              you can charge the bike.
            </p>
          </article>

          <article className="motorcycle-guide__card">
            <span>02</span>
            <h3>Longer rides</h3>
            <p>
              Check the estimated range for your routes and plan charging
              stops before you set out.
            </p>
          </article>

          <article className="motorcycle-guide__card">
            <span>03</span>
            <h3>Ownership support</h3>
            <p>
              Before choosing, confirm the battery warranty, service options,
              and support available in your area.
            </p>
          </article>
        </div>

        <a
          className="motorcycles-button motorcycle-guide__button"
          href="#motorcycle-list"
        >
          Compare motorcycles <span aria-hidden="true">↑</span>
        </a>
      </section>

      {/* Same 360° model viewer used by the Home page */}
      {selectedBike && (
        <div
          className="bike-viewer-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeViewer();
          }}
        >
          <section
            className="bike-viewer-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedBike.name} 360 viewer`}
          >
            <button
              className="bike-viewer-close"
              type="button"
              onClick={closeViewer}
              aria-label="Close 360 viewer"
            >
              ×
            </button>

            {isLoading ? (
              <div className="bike-viewer-loader">
                <div className="bike-loader-icon">⚡</div>
                <div className="bike-loader-bar">
                  <span />
                </div>
                <p>PREPARING YOUR RIDE</p>
                <h2>{selectedBike.name}</h2>
                <span>Getting every detail ready</span>
              </div>
            ) : (
              <>
                <div className="bike-viewer-heading">
                  <p>360° EXPERIENCE</p>
                  <h2>{selectedBike.name}</h2>
                  <span>Drag to rotate · Pinch or scroll to zoom</span>
                </div>

                <model-viewer
                  className="home-bike-model"
                  src={selectedBike.model}
                  alt={`3D model of ${selectedBike.name}`}
                  camera-controls
                  auto-rotate
                  auto-rotate-delay="1200"
                  rotation-per-second="18deg"
                  shadow-intensity="1.2"
                  exposure="1.25"
                  environment-image="neutral"
                  interaction-prompt="none"
                  touch-action="pan-y"
                />

                <div className="bike-viewer-footer">
                  <span>DRAG TO EXPLORE</span>
                  <span>EV MOTORS — 3D EXPERIENCE</span>
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}