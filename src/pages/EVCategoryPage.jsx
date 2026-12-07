import { useState } from "react";
import "./EVCategoryPage.css";

export default function EVCategoryPage({
  title,
  eyebrow,
  description,
  heroImage,
  heroVideo,
  vehicles = [],
  pageClassName ="",
}) {
  const categories = [
    "All",
    ...new Set(vehicles.map((vehicle) => vehicle.category)),
  ];

  const [activeCategory, setActiveCategory] = useState("All");

  const visibleVehicles =
    activeCategory === "All"
      ? vehicles
      : vehicles.filter((vehicle) => vehicle.category === activeCategory);

  return (
    <main className={`ev-category-page ${pageClassName}`}>
      <section
        className={`ev-category-hero${heroVideo ? " has-video" : ""}`}
        style={
          !heroVideo && heroImage
            ? {
                backgroundImage: `linear-gradient(90deg, rgba(7, 10, 8, 0.92), rgba(7, 10, 8, 0.3)), url("${heroImage}")`,
              }
            : undefined
        }
      >
        {heroVideo && (
          <>
            <video
              className="ev-category-hero__video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Electric car hero video"
            >
              <source src={heroVideo} type="video/mp4" />
            </video>
            <div className="ev-category-hero__overlay" />
          </>
        )}

        <div className="ev-category-hero__content">
          <p className="ev-category-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="ev-category-hero__description">{description}</p>
          <a className="ev-category-button" href="#vehicle-list">
            Explore vehicles <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="ev-vehicle-list" id="vehicle-list">
        <div className="ev-vehicle-list__heading">
          <div>
            <p className="ev-category-eyebrow">THE LINEUP</p>
            <h2>Find your next ride</h2>
          </div>

          <div className="ev-category-filters" aria-label="Filter vehicles">
            {categories.map((category) => (
              <button
                className={
                  activeCategory === category
                    ? "ev-category-filter is-active"
                    : "ev-category-filter"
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

        <div className="ev-vehicle-grid">
          {visibleVehicles.map((vehicle) => (
            <article className="ev-vehicle-card" key={vehicle.name}>
              <div className="ev-vehicle-card__image-wrap">
                <img
                  src={vehicle.image}
                  alt={vehicle.alt}
                  className="ev-vehicle-card__image"
                  loading="lazy"
                />
                <span className="ev-vehicle-card__category">
                  {vehicle.category}
                </span>
              </div>

              <div className="ev-vehicle-card__content">
                <h3>{vehicle.name}</h3>
                <p className="ev-vehicle-card__description">
                  {vehicle.description}
                </p>

                <div className="ev-vehicle-card__details">
                  <div>
                    <span>Range</span>
                    <strong>{vehicle.range}</strong>
                  </div>
                  <div>
                    <span>Charging time</span>
                    <strong>{vehicle.charging}</strong>
                  </div>
                </div>

                <a className="ev-vehicle-card__link" href="/#service">
                  Enquire about this vehicle{" "}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="ev-category-note">
          Sample content and specifications. Replace these with verified details
          for your vehicles.
        </p>
      </section>
    </main>
  );
}