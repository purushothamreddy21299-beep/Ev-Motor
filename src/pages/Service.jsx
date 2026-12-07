import { useEffect, useRef, useState } from "react";
import "./Service.css";

const serviceData = {
  bike: {
    label: "Electric bikes",
    intro: "Checks for the battery, charging system, motor, and everyday safety.",
    services: [
      {
        title: "Battery & charging",
        tag: "POWER SYSTEM",
        image: "/images/service/bike-battery.jpg",
        alt: "Electric bike battery and charging equipment",
        text: "Inspect battery condition, charging connections, cables, and system alerts.",
      },
      {
        title: "Motor & drivetrain",
        tag: "PERFORMANCE",
        image: "/images/service/bike-drivetrain.jpg",
        alt: "Electric bike motor and drivetrain",
        text: "Review motor operation, drive components, chain or belt, and unusual noise.",
      },
      {
        title: "Brakes & tyres",
        tag: "SAFETY",
        image: "/images/service/bike-brakes.jpg",
        alt: "Electric bike brake and wheel assembly",
        text: "Check brake condition, tyre wear, lights, controls, and key safety items.",
      },
      {
        title: "Diagnostics",
        tag: "SYSTEM CHECK",
        image: "/images/service/bike-diagnostics.jpg",
        alt: "Technician checking an electric bike",
        text: "Review available system warnings and model-compatible software updates.",
      },
    ],
  },
  car: {
    label: "Electric cars",
    intro: "Care for high-voltage systems, charging, tyres, brakes, and comfort.",
    services: [
      {
        title: "Battery & charging",
        tag: "POWER SYSTEM",
        image: "/images/service/car-battery.jpg",
        alt: "Electric car charging connection",
        text: "Inspect charging connections, charge-port condition, and available battery alerts.",
      },
      {
        title: "Motor & cooling",
        tag: "PERFORMANCE",
        image: "/images/service/car-drivetrain.jpg",
        alt: "Electric car motor and drive components",
        text: "Review drive-system operation and the vehicle’s relevant cooling components.",
      },
      {
        title: "Brakes, tyres & suspension",
        tag: "SAFETY",
        image: "/images/service/car-brakes.jpg",
        alt: "Electric car wheel and braking system",
        text: "Check tyre wear, braking components, suspension, and essential safety items.",
      },
      {
        title: "Vehicle diagnostics",
        tag: "SYSTEM CHECK",
        image: "/images/service/car-diagnostics.jpg",
        alt: "Technician inspecting an electric car",
        text: "Review available vehicle alerts and model-compatible software updates.",
      },
    ],
  },
  auto: {
    label: "Electric autos",
    intro: "Practical checks for daily use, passenger safety, and reliable operation.",
    services: [
      {
        title: "Battery & charging",
        tag: "POWER SYSTEM",
        image: "/images/service/auto-battery.jpg",
        alt: "Electric auto battery and charging system",
        text: "Inspect battery connections, charging, and relevant electrical warnings.",
      },
      {
        title: "Motor & drive system",
        tag: "PERFORMANCE",
        image: "/images/service/auto-drivetrain.jpg",
        alt: "Electric auto motor and drivetrain",
        text: "Review motor operation, drive components, and signs of wear or unusual noise.",
      },
      {
        title: "Brakes, tyres & steering",
        tag: "SAFETY",
        image: "/images/service/auto-brakes.jpg",
        alt: "Electric auto wheel and brake assembly",
        text: "Check braking, tyre condition, steering response, lights, and safety items.",
      },
      {
        title: "Chassis & diagnostics",
        tag: "SYSTEM CHECK",
        image: "/images/service/auto-diagnostics.jpg",
        alt: "Technician checking an electric auto",
        text: "Inspect key chassis points and review available system alerts.",
      },
    ],
  },
};

const serviceSteps = [
  {
    number: "01",
    title: "Choose your vehicle",
    text: "Select a bike, car, or auto to explore common service areas.",
  },
  {
    number: "02",
    title: "Tell us what you need",
    text: "Share a service request, warning light, or concern with our team.",
  },
  {
    number: "03",
    title: "Get an inspection",
    text: "A technician checks the relevant systems and explains the findings.",
  },
  {
    number: "04",
    title: "Review the recommendation",
    text: "We explain proposed work and costs before you decide how to proceed.",
  },
];

export default function Service() {
  const [activeVehicle, setActiveVehicle] = useState("bike");
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.play().catch(() => {
      // Autoplay may be blocked by the browser. The video remains muted.
    });

    return () => video.pause();
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".service-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("service-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("service-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [activeVehicle]);

  const selectedVehicle = serviceData[activeVehicle];

  return (
    <main className="service-page">
      <section className="service-hero">
        <video
          ref={videoRef}
          className="service-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/service/service-hero-poster.jpg"
          aria-hidden="true"
        >
          <source src="/videos/service_vidoeo.mp4" type="video/mp4" />
        </video>

        <div className="service-hero-overlay" />

        <div className="service-hero-content service-reveal">
          <p className="service-eyebrow">
            <span /> EV MOTORS SERVICE
          </p>
          <h1>
            Care that keeps
            <br />
            you <em>moving.</em>
          </h1>
          <p className="service-hero-text">
            Clear guidance and considered care for your electric bike, car, or
            auto—through every stage of ownership.
          </p>
          <a className="service-primary-button" href="#service-options">
            Explore service <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="service-hero-bottom">
          <span>BIKES · CARS · AUTOS</span>
          <span>01 — SERVICE</span>
        </div>
      </section>

      <section className="service-options" id="service-options">
        <div className="service-section-heading service-reveal">
          <div>
            <p className="service-eyebrow">
              <span /> SERVICE FOR YOUR VEHICLE
            </p>
            <h2>Know what your ride needs.</h2>
          </div>
          <p>
            Choose a vehicle to explore common inspection and service areas.
          </p>
        </div>

        <div className="service-tabs" role="tablist" aria-label="Vehicle type">
          {Object.entries(serviceData).map(([key, vehicle]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeVehicle === key}
              className={activeVehicle === key ? "active" : ""}
              onClick={() => setActiveVehicle(key)}
            >
              {vehicle.label}
            </button>
          ))}
        </div>

        <div className="service-vehicle-intro">
          <h3>{selectedVehicle.label}</h3>
          <p>{selectedVehicle.intro}</p>
        </div>

        <div className="service-card-grid">
          {selectedVehicle.services.map((item, index) => (
            <article
              className="service-card service-reveal"
              key={`${activeVehicle}-${item.title}`}
              style={{ "--service-delay": `${index * 90}ms` }}
            >
              <div className="service-card-image">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
                <span className="service-card-number">{item.tag}</span>
              </div>

              <div className="service-card-copy">
                <span className="service-card-index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="service-note">
          Service requirements vary by model. Ask your technician to confirm
          the checks and intervals for your vehicle.
        </p>
      </section>

      <section className="service-process">
        <div className="service-section-heading service-reveal">
          <div>
            <p className="service-eyebrow">
              <span /> SIMPLE, CLEAR, CONSIDERED
            </p>
            <h2>Here’s how service works.</h2>
          </div>
          <p>
            You stay informed, including before any recommended work begins.
          </p>
        </div>

        <div className="service-process-grid">
          {serviceSteps.map((step, index) => (
            <article
              className="service-process-card service-reveal"
              key={step.number}
              style={{ "--service-delay": `${index * 90}ms` }}
            >
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="service-cta service-reveal" id="service-contact">
        <div>
          <p className="service-eyebrow">
            <span /> NEED A HAND?
          </p>
          <h2>Let’s get you moving.</h2>
          <p>
            Tell us what you ride and what you need. Our team can help you find
            the right next step.
          </p>
        </div>

        <a
          className="service-primary-button"
          href="mailto:YOUR_EXPERT_EMAIL?subject=EV%20vehicle%20service"
        >
          Talk to our service team <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  );
}