import { useEffect, useRef, useState } from "react";
import "./EVCars.css";

const cars = [
  {
    id: "range-rover",
    name: "Range Rover Sport SVR",
    category: "RANGE ROVER",
    image: "/images/cars/range-rover-red.jpg",
    model: "/models/cars/range-rover-svr.glb",
    paintMaterials: ["carPaint"],
    heading: "A confident presence on every road.",
    description:
      "Explore the Range Rover Sport SVR from every angle. Select a paint color or use the camera views to inspect the wheels, lights, and front badge.",
    note: "This 2015 SVR model is a 3D demonstration model, not an electric Range Rover.",
  },
  {
    id: "audi",
    name: "Audi Novulari",
    category: "AUDI",
    image: "/images/cars/audi_e-tron GT.webp",
    model: "/models/cars/2018_audi_e-tron_gt_concept.glb",
    paintMaterials: ["body"],
    heading: "Technology meets expressive design.",
    description:
      "Explore the Audi model in 360°. Choose a paint color and move between exterior camera views.",
    note: "Features and equipment vary by Audi model and trim.",
  },
  {
    id: "bmw-x7",
    name: "BMW X7 xDrive40i",
    category: "BMW",
    image: "/images/cars/bmw-x7.jpg",
    model: "/models/cars/bmw-x7.glb",
    paintMaterials: ["carpaint", "kuzov_1"],
    heading: "Space with a strong presence.",
    description:
      "Take a closer look at this BMW X7 model, from its body finish to its wheels, front lighting, and badge.",
    note: "This 2019 xDrive40i model is a 3D demonstration model, not an electric BMW.",
  },
  {
    id: "bmw-x5",
    name: "BMW X5",
    category: "BMW",
    image: "/images/cars/bmw-x5.jpg",
    model: "/models/cars/bmw-x5.glb",
    paintMaterials: ["carpaint"],
    heading: "Made for the everyday journey.",
    description:
      "Rotate the model, try a different body color, and explore the exterior from several camera views.",
    note: "This 2015 model is a 3D demonstration model, not an electric BMW.",
  },
];

const paintColors = [
  { name: "Original", value: null, swatch: "linear-gradient(135deg, #dce0dc 50%, #747a76 50%)" },
  { name: "Arctic white", value: "#e8e8e4", swatch: "#e8e8e4" },
  { name: "Electric green", value: "#b8ed42", swatch: "#b8ed42" },
  { name: "Deep red", value: "#a82028", swatch: "#a82028" },
  { name: "Midnight blue", value: "#163b66", swatch: "#163b66" },
  { name: "Graphite", value: "#424747", swatch: "#424747" },
];

const cameraViews = [
  { id: "overview", label: "Overview", orbit: "35deg 70deg 100%" },
  { id: "wheels", label: "Wheels", orbit: "90deg 75deg 62%" },
  { id: "lights", label: "Lights", orbit: "0deg 70deg 58%" },
  { id: "brand", label: "Brand", orbit: "0deg 85deg 48%" },
];

function hexToRgba(hex) {
  const clean = hex.replace("#", "");
  const value = Number.parseInt(clean, 16);

  return [
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
    1,
  ];
}

export default function EVCars() {
  const [viewerCar, setViewerCar] = useState(null);
  const [paintColor, setPaintColor] = useState(null);
  const [viewerMessage, setViewerMessage] = useState("");
  const viewerRef = useRef(null);
  const originalPaintRef = useRef(new Map());

  function openViewer(car) {
    setViewerCar(car);
    setPaintColor(null);
    setViewerMessage("");
  }

  function closeViewer() {
    setViewerCar(null);
    setPaintColor(null);
    setViewerMessage("");
  }

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || !viewerCar) return;

    let isActive = true;

    function applyPaint() {
      if (!isActive || !viewer.model) return;

      const allowedNames = viewerCar.paintMaterials.map((name) =>
        name.toLowerCase()
      );

      const materials = viewer.model.materials.filter((material) =>
        allowedNames.includes((material.name || "").toLowerCase())
      );

      if (materials.length === 0) {
        setViewerMessage("This model’s paint material could not be found.");
        return;
      }

      materials.forEach((material) => {
        const pbr = material.pbrMetallicRoughness;
        if (!pbr) return;

        const key = `${viewerCar.model}:${material.name}`;

        if (!originalPaintRef.current.has(key)) {
          originalPaintRef.current.set(
            key,
            Array.from(pbr.baseColorFactor || [1, 1, 1, 1])
          );
        }

        if (paintColor) {
          pbr.setBaseColorFactor(hexToRgba(paintColor));
        } else {
          pbr.setBaseColorFactor(originalPaintRef.current.get(key));
        }
      });

      setViewerMessage(
        paintColor
          ? "Paint color updated. Textured models may show a tinted finish."
          : ""
      );
    }

    viewer.addEventListener("load", applyPaint);

    if (viewer.loaded) {
      applyPaint();
    }

    return () => {
      isActive = false;
      viewer.removeEventListener("load", applyPaint);
    };
  }, [viewerCar, paintColor]);

  function selectCameraView(view) {
    const viewer = viewerRef.current;
    if (!viewer) return;

    viewer.setAttribute("camera-orbit", view.orbit);
    viewer.setAttribute("camera-target", "auto");

    setViewerMessage(
      `${view.label} camera view selected. Drag the model to fine-tune the angle.`
    );
  }

  function showChargePortMessage() {
    setViewerMessage(
      "A modeled charge port is not included in this car’s GLB file."
    );
  }

  return (
    <main className="evcars-page">
      {/* Same hero video file and hero content */}
      <section className="evcars-hero">
        <video
          className="evcars-hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={cars[0].image}
        >
          <source src="/videos/ev-car-2.mp4" type="video/mp4" />
        </video>

        <div className="evcars-hero__shade" />

        <div className="evcars-hero__content">
          <p className="evcars-eyebrow">EV MOTORS · ELECTRIC CARS</p>
          <h1>Every journey, electrified.</h1>
          <p>
            Explore the cars, discover the details, and take a closer look at
            every model.
          </p>
          <a className="evcars-button" href="#car-lineup">
            Explore cars <span aria-hidden="true">↓</span>
          </a>
        </div>

        <span className="evcars-hero__scroll">SCROLL TO EXPLORE</span>
      </section>

      {/* Alternating car image and information sections */}
      <section className="evcars-lineup" id="car-lineup">
        <div className="evcars-lineup__heading">
          <p className="evcars-eyebrow">THE CAR COLLECTION</p>
          <h2>Designed around the journey.</h2>
          <p>Choose a car to explore its details and interactive model.</p>
        </div>

        {cars.map((car, index) => (
          <article
            className={`evcars-feature ${
              index % 2 === 1 ? "evcars-feature--reverse" : ""
            }`}
            key={car.id}
          >
            <div className="evcars-feature__image">
              <img src={car.image} alt={car.name} loading="lazy" />
              <span className="evcars-feature__number">
                0{index + 1} / 0{cars.length}
              </span>
            </div>

            <div className="evcars-feature__copy">
              <p className="evcars-eyebrow">{car.category}</p>
              <h2>{car.heading}</h2>
              <p className="evcars-feature__description">{car.description}</p>
              <p className="evcars-feature__note">{car.note}</p>

              <button
                className="evcars-feature__button"
                type="button"
                onClick={() => openViewer(car)}
              >
                Open 360° view <span aria-hidden="true">↗</span>
              </button>
            </div>
          </article>
        ))}
      </section>

      <footer className="evcars-footer">
        <a className="evcars-footer__logo" href="/">
          EV <span>MOTORS</span>
        </a>
        <p>Electric rides for every journey.</p>
        <span>© 2026 EV Motors</span>
      </footer>

      {viewerCar && (
        <div
          className="evcars-viewer-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeViewer();
          }}
        >
          <section
            className="evcars-viewer"
            role="dialog"
            aria-modal="true"
            aria-label={`${viewerCar.name} 360 degree viewer`}
          >
            <header className="evcars-viewer__header">
              <div>
                <p className="evcars-eyebrow">360° CONFIGURATOR</p>
                <h2>{viewerCar.name}</h2>
              </div>

              <button
                className="evcars-viewer__close"
                type="button"
                onClick={closeViewer}
                aria-label="Close 360 degree viewer"
              >
                ×
              </button>
            </header>

            
<model-viewer
  key={viewerCar.model}
  ref={viewerRef}
  className="evcars-viewer__model"
  src={viewerCar.model}
  poster={viewerCar.image}
  alt={`Rotating 3D model of ${viewerCar.name}`}
  loading="eager"
  reveal="auto"
  camera-controls
  auto-rotate
  auto-rotate-delay="1200"
  rotation-per-second="12deg"
  camera-orbit="35deg 70deg 105%"
  camera-target="auto"
  shadow-intensity="1.2"
  exposure="1.3"
  environment-image="neutral"
  interaction-prompt="none"
  touch-action="pan-y"
/>

            <div className="evcars-viewer__controls">
              <div className="evcars-viewer__control-group">
                <p>PAINT COLOR</p>
                <div className="evcars-color-list">
                  {paintColors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      className={`evcars-color ${
                        paintColor === color.value ? "is-selected" : ""
                      }`}
                      style={{ "--paint-swatch": color.swatch }}
                      onClick={() => setPaintColor(color.value)}
                      aria-label={color.name}
                      aria-pressed={paintColor === color.value}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              <div className="evcars-viewer__control-group">
                <p>VIEW DETAILS</p>
                <div className="evcars-view-list">
                  {cameraViews.map((view) => (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => selectCameraView(view)}
                    >
                      {view.label}
                    </button>
                  ))}

                  <button
                    type="button"
                    className="evcars-charge-button"
                    onClick={showChargePortMessage}
                  >
                    Charge Point
                  </button>
                </div>
              </div>

              <div className="evcars-viewer__footer">
                <span>
                  Drag to rotate · Scroll or pinch to zoom
                </span>
                <span>
                  {viewerMessage || "Camera views are approximate; drag to fine-tune."}
                </span>
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}