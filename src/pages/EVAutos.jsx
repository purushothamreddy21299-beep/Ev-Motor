import EVCategoryPage from "./EVCategoryPage";
import "./EVAutos.css";

const autos = [
  {
    name: "EV Passenger Auto",
    category: "Passenger",
    description: "A sample electric auto for convenient city travel.",
    range: "Add range",
    charging: "Add charging time",
    image: "public/images/autos/auto.png",
    alt: "Auto-rickshaw being driven on an Indian street",
  },
  {
    name: "EV Cargo Auto",
    category: "Cargo",
    description: "A sample three-wheeler for local delivery journeys.",
    range: "Add range",
    charging: "Add charging time",
    image: "public/images/autos/auto2.png",
    alt: "Auto-rickshaws parked on an Indian street",
  },
  {
    name: "EV City Auto",
    category: "City",
    description: "A sample compact auto for everyday urban routes.",
    range: "Add range",
    charging: "Add charging time",
    image: "public/images/autos/auto3.png",
    alt: "City auto-rickshaw",
  },
];

export default function EVAutos() {
  return (
    <EVCategoryPage
      pageClassName="ev-autos-page"
      eyebrow="EV MOTORS · ELECTRIC AUTOS"
      title="Better journeys for every street."
      description="Explore sample electric autos for passenger travel, city routes, and local deliveries."
      heroImage={autos[0].image}
      heroVideo="/videos/ev-autos-hero.mp4"
      vehicles={autos}
    />
  );
}