import "./Home.css";
import { useEffect, useRef, useState } from "react";
// import BikeShowcase from "./components/BikeShowcase";
// import VehicleCard from "./components/VehicleCard";
// import Motorcycle360 from "./components/Motorcycle360";
import BikeFeature from "./components/BikeFeature";
import AwardsSection from "./components/AwardsSection";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import EVVideoGallery from "./components/EVVideoGallery";
import CommunitySection from "./components/CommunitySection";



const vehicles = [
  {
    id: "electric-bikes",
    name: "EV Bikes",
    category: "EV Bike",
    description: "Electric bikes for your everyday rides.",
  },
  {
    id: "electric-cars",
    name: "EV Cars",
    category: "EV Car",
    description: "Electric cars for comfortable journeys.",
  },
  {
    id: "electric-autos",
    name: "EV Autos",
    category: "EV Auto",
    description: "Electric autos for city travel.",
  },
];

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

const evVideos = [
  {
    title: "Design in motion",
    description: "Discover the details behind electric riding.",
    src: "/videos/ev-story-1.mp4"
  },
  {
    title: "The electric ride",
    description: "See how electric mobility comes to life.",
    src: "/videos/ev-story-2.mp4",
  },
];

const fastChargeDetails = [
  "The battery charged from 10% to 50% in just five minutes.",
  "It reached 70% in a little over nine minutes and 80% in about 12 minutes.",
  "Even more surprising, this was achieved using an air-cooled setup instead of the liquid cooling systems typically required for high-speed charging in larger electric vehicles.",
];

const mantisDetails = [
  "Unleash your inner stealth predator with the Urban Black Mantis, the first color variant of Orxa Energies' groundbreaking electric bike.",
  "Designed for riders who appreciate subtlety and minimalism, it blends seamlessly into city roads, letting your skills and the bike's performance take center stage.",
];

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

function EVVideoSequence() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView) {
      video.play().catch(() => { });
    } else {
      video.pause();
    }

    return () => video.pause();
  }, [activeIndex, isInView]);

  function changeVideo(direction) {
    videoRef.current?.pause();

    setActiveIndex((currentIndex) => {
      return (currentIndex + direction + evVideos.length) % evVideos.length;
    });
  }

  const currentVideo = evVideos[activeIndex];

  return (
    <section className="ev-video-section scroll-reveal" ref={sectionRef}>
      <div className="ev-video-heading">
        <p>EV MOTORS FILMS</p>
        <h2>Electric, in motion.</h2>
      </div>

      <article className="ev-video-card">
        <div className="ev-video-frame">
          <video
            key={currentVideo.src}
            ref={videoRef}
            src={currentVideo.src}
            controls
            muted
            playsInline
            preload="metadata"
          >
            Your browser does not support video playback.
          </video>
        </div>

        <div className="ev-video-details">
          <div>
            <span className="ev-video-label">
              FILM 0{activeIndex + 1} / 0{evVideos.length}
            </span>
            <h3>{currentVideo.title}</h3>
            <p>{currentVideo.description}</p>
          </div>

          <div className="ev-video-buttons">
            <button type="button" onClick={() => changeVideo(-1)}>
              ← Previous
            </button>
            <button type="button" onClick={() => changeVideo(1)}>
              Next video →
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}

function SavingsCalculator() {
  const [dailyKm, setDailyKm] = useState(31);
  const [bikeType, setBikeType] = useState("motorcycle");
  const [petrolPrice, setPetrolPrice] = useState(102);
  const [electricityRate, setElectricityRate] = useState(8);

  const electricUse = bikeType === "scooter" ? 0.035 : 0.05;
  const petrolMileage = bikeType === "scooter" ? 45 : 40;

  const monthlyKm = dailyKm * 30;
  const petrolCost = Math.round((monthlyKm / petrolMileage) * petrolPrice);
  const electricCost = Math.round(
    monthlyKm * electricUse * electricityRate
  );
  const monthlySavings = Math.max(petrolCost - electricCost, 0);
  const annualSavings = monthlySavings * 12;
  const chartMax = Math.max(petrolCost, electricCost, 1);

  const money = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section className="savings-section scroll-reveal" id="savings">
      <div className="savings-intro">
        <p className="savings-eyebrow">MAKE EVERY KILOMETRE COUNT</p>
        <h2>See what you could save by going electric.</h2>
        <p className="savings-description">
          Adjust your daily distance and local energy prices to get an estimate
          of your potential running-cost savings.
        </p>

        <div className="savings-results">
          <div>
            <strong>{money(annualSavings)}</strong>
            <span>Estimated annual savings</span>
          </div>
          <div>
            <strong>{money(monthlySavings)}</strong>
            <span>Estimated monthly savings</span>
          </div>
        </div>

        <a
          className="experts-link"
          href="mailto:YOUR_EXPERT_EMAIL?subject=Electric%20bike%20savings"
        >
          Talk to our experts <span aria-hidden="true">→</span>
        </a>
        <small className="experts-note">
          Replace YOUR_EXPERT_EMAIL with your business email address.
        </small>
      </div>

      <div className="savings-calculator">
        <div className="calculator-controls">
          <label>
            Vehicle type
            <select
              value={bikeType}
              onChange={(event) => setBikeType(event.target.value)}
            >
              <option value="motorcycle">Electric motorcycle</option>
              <option value="scooter">Electric scooter</option>
            </select>
          </label>

          <div className="distance-control">
            <div className="distance-label">
              <label htmlFor="daily-distance">Your daily distance</label>
              <strong>{dailyKm} km</strong>
            </div>

            <input
              id="daily-distance"
              type="range"
              min="5"
              max="150"
              step="1"
              value={dailyKm}
              onChange={(event) => setDailyKm(Number(event.target.value))}
            />

            <div className="range-labels">
              <span>5 km</span>
              <span>150 km</span>
            </div>
          </div>

          <details className="rate-settings">
            <summary>Adjust local prices</summary>
            <div className="rate-inputs">
              <label>
                Petrol price (₹/litre)
                <input
                  type="number"
                  min="1"
                  value={petrolPrice}
                  onChange={(event) =>
                    setPetrolPrice(Number(event.target.value) || 0)
                  }
                />
              </label>
              <label>
                Electricity price (₹/kWh)
                <input
                  type="number"
                  min="1"
                  value={electricityRate}
                  onChange={(event) =>
                    setElectricityRate(Number(event.target.value) || 0)
                  }
                />
              </label>
            </div>
          </details>
        </div>

        <div className="cost-chart">
          <div className="chart-heading">
            <div>
              <span>MONTHLY RUNNING COST</span>
              <strong>{monthlyKm} km estimated</strong>
            </div>
            <span className="chart-unit">INR / MONTH</span>
          </div>

          <div className="chart-bars">
            <div className="chart-column">
              <strong>{money(petrolCost)}</strong>
              <div
                className="chart-bar petrol-bar"
                style={{
                  height: `${Math.max((petrolCost / chartMax) * 100, 8)}%`,
                }}
              />
              <span>Petrol bike</span>
            </div>

            <div className="chart-column">
              <strong>{money(electricCost)}</strong>
              <div
                className="chart-bar electric-bar"
                style={{
                  height: `${Math.max((electricCost / chartMax) * 100, 8)}%`,
                }}
              />
              <span>Electric bike</span>
            </div>
          </div>

          <div className="chart-legend">
            <span>
              <i className="legend-petrol" /> Estimated petrol cost
            </span>
            <span>
              <i className="legend-electric" /> Estimated charging cost
            </span>
          </div>

          <p className="estimate-disclaimer">
            Estimate only. Uses 40 km/l for a petrol motorcycle, 0.05 kWh/km
            for an electric motorcycle, petrol at ₹102/litre, and electricity
            at ₹8/kWh. Actual costs vary by vehicle and location.
          </p>
        </div>
      </div>
    </section>
  );
}

// -------------------------- cities -------------------------

const evCities = [
  {
    id: "bengaluru",
    name: "Bengaluru",
    image: "/images/ev-stores/bengaluru.jpg",
  },
  {
    id: "chennai",
    name: "Chennai",
    image: "/images/ev-stores/chennai.jpg",
  },
  {
    id: "delhi-ncr",
    name: "Delhi NCR",
    image: "/images/ev-stores/delhi-ncr.jpg",
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    image: "/images/ev-stores/hyderabad.jpg",
  },
  {
    id: "hyderabad-second",
    name: "Mumbai",
    image: "/images/ev-stores/mumbai.jpg",
  },
];

function EVStoreLocator() {
  const [selectedCity, setSelectedCity] = useState("Bengaluru");

  function getMapsLink(city) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `electric bike showroom ${city}`
    )}`;
  }

  return (
    <section className="ev-store-section scroll-reveal" id="ev-stores">
      <div className="ev-store-top">
        <div className="ev-store-copy">
          <p className="ev-store-eyebrow">
            EV MOTORS · EXPERIENCE CENTRES
          </p>

          <h2>
            Come on over.
            <br />
            Meet us in
          </h2>

          <p className="ev-store-description">
            See our electric bikes up close, explore the details, and get help
            choosing the right ride.
          </p>

          <a
            className="ev-store-link"
            href={getMapsLink(selectedCity)}
            target="_blank"
            rel="noreferrer"
          >
            Find EV stores <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="ev-store-visual">
          <img
            src="/images/ev-stores/ev-storefront.png"
            alt="EV Motors experience centre"
            loading="lazy"
          />
        </div>
      </div>

      <div className="ev-city-cards">
        {evCities.map((city) => (
          <a
            className={`ev-city-card ${
              selectedCity === city.name ? "is-selected" : ""
            }`}
            href={getMapsLink(city.name)}
            target="_blank"
            rel="noreferrer"
            key={city.id}
            onMouseEnter={() => setSelectedCity(city.name)}
            onFocus={() => setSelectedCity(city.name)}
            style={{ "--city-image": `url("${city.image}")` }}
          >
            <span>{city.name}</span>
            <span className="ev-city-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function HomeVehicleCategories() {
  const categories = [
    {
      number: "01",
      name: "Electric bikes",
      description: "Explore electric rides for everyday journeys and open roads.",
      link: "/motorcycles",
      action: "Explore bikes",
    },
    {
      number: "02",
      name: "Electric cars",
      description: "Discover electric cars designed for comfortable travel.",
      link: "/cars",
      action: "Explore cars",
    },
    {
      number: "03",
      name: "Electric autos",
      description: "Find electric three-wheelers for city and passenger travel.",
      link: "/autos",
      action: "Explore autos",
    },
  ];

  return (
    <section
      className="home-categories-section scroll-reveal"
      aria-labelledby="home-categories-title"
    >
      <div className="home-categories-heading">
        <p className="home-categories-eyebrow">FIND YOUR WAY FORWARD</p>
        <h2 id="home-categories-title">Explore electric mobility.</h2>
        <p>
          Choose a vehicle type to see the options available in the EV Motors
          collection.
        </p>
      </div>

      <div className="home-categories-grid">
        {categories.map((category) => (
          <a
            className="home-category-card"
            href={category.link}
            key={category.number}
          >
            <span className="home-category-number">{category.number}</span>

            <div className="home-category-card-copy">
              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </div>

            <span className="home-category-action">
              {category.action}
              <span aria-hidden="true">↗</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function EVAboutSection() {
  return (
    <section className="ev-about-section" aria-labelledby="ev-about-title">
      <div className="ev-about-copy">
        <h2 id="ev-about-title">
          About <span>EV Motors</span>
        </h2>

        <p>
          Discover electric bikes and mobility designed for everyday journeys.
          EV Motors brings vehicles, useful information, and ways to explore
          electric riding together in one place.At Ola Electric, we're redefining mobility with our vision of "India Inside" by building a powertrain (4680 Bharat Cell & ferrite motor) and technology (MoveOS) in-house. Powered by our cutting-edge MoveOS platform, we deliver smarter, connected, and constantly evolving experiences. With a community of nearly 1 million riders, we’re driving India towards a sustainable, electric future.
        </p>

        <blockquote>
          Moving everyday journeys toward an electric future.
        </blockquote>

        <a className="ev-about-link" href="#bike-collection">
          Learn more <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="ev-about-image-wrap">
        <img
          src="/images/about-pic.png"
          alt="Veitis electric motorcycle"
          className="ev-about-image"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}

function Home() {
  const page = new URLSearchParams(window.location.search).get("page");
  const [selectedBike, setSelectedBike] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isHeroMenuOpen, setIsHeroMenuOpen] = useState(false);


  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      allowNestedScroll: true,
      smoothWheel: true,
      duration: 1.1,
      wheelMultiplier: 0.9,
    });

    return () => lenis.destroy();
  }, []);


  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => {
      element.classList.add("will-reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [page]);

  useEffect(() => {
    if (!selectedBike) return;

    setIsLoading(true);
    const timer = window.setTimeout(() => setIsLoading(false), 3000);

    return () => window.clearTimeout(timer);
  }, [selectedBike]);

  function closeViewer() {
    setSelectedBike(null);
    setIsLoading(false);
  }

  // if (page === "motorcycle360") {
  //   return (
  //     <main>
  //       <a className="configure-button" href="/">
  //         ← Back to EV Motors
  //       </a>
  //       <Motorcycle360 />
  //     </main>
  //   );
  // }

  return (
    <main>
      <section id="home" className="hero hero-image">
        <div className="hero-menu">
          <button
            type="button"
            className="hero-menu-toggle"
            aria-label={isHeroMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isHeroMenuOpen}
            aria-controls="hero-menu-dropdown"
            onClick={() => setIsHeroMenuOpen((isOpen) => !isOpen)}
          >
            <span className="hero-menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          {isHeroMenuOpen && (
            <nav className="hero-menu-dropdown" id="hero-menu-dropdown">
              <a href="/signup" onClick={() => setIsHeroMenuOpen(false)}>
                Sign in
              </a>
              <a href="aboutus" onClick={() => setIsHeroMenuOpen(false)}>
                About us
              </a>
            </nav>
          )}
        </div>
        <div id="explore" className="hero-image-content">
          {/* <p className="hero-eyebrow">EV MOTORS · ELECTRIC MOBILITY</p>
          <h1>Ride the next evolution.</h1> */}
          {/* <p className="hero-description">
            Discover electric motorcycles designed to move you forward.
          </p> */}
          <a className="hero-button" href="motorcycles">
            Explore motorcycles <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      {/* <BikeCardsCarousel onSelectBike={setSelectedBike} /> */}
      <HomeVehicleCategories />
      <EVVideoSequence />
      <SavingsCalculator />
      <AwardsSection />
      <EVVideoGallery />
      
      
      

      <BikeFeature
        direction="left"
        imageSrc="/images/fast-charge-bike.jpg"
        heading="Five-Minute Charging Breakthrough"
        details={fastChargeDetails}
      />

      <BikeFeature
        direction="right"
        imageSrc="/images/second-bike.jpg"
        heading="Urban Black Mantis"
        details={mantisDetails}
      />

<CommunitySection />
<EVStoreLocator />
<EVAboutSection />

      

      {/* <section id="service" className="vehicle-section scroll-reveal">
        <h2>Service</h2>
        <p>Support and care for your electric vehicle.</p>
      </section>

      <section id="ride" className="vehicle-section scroll-reveal">
        <h2>Ride</h2>
        <p>Discover a smoother way to travel every day.</p>
      </section>

      <section id="motoculture" className="vehicle-section scroll-reveal">
        <h2>Motoculture</h2>
        <p>Meet the people and ideas moving electric mobility forward.</p>
      </section> */}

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

export default Home;