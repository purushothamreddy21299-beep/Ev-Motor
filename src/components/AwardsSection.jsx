import "./AwardsSection.css";

const logos = [
  { name: "Zee", src: "/images/awards/award1" },
  { name: "ABP", src: "/images/awards/award2" },
  { name: "Mcielo", src: "/images/awards/award3" },
  { name: "The Economic Times", src: "/images/awards/award4" },
  { name: "AckoDrive", src: "/images/awards/award5" },
  { name: "CNBC TV18", src: "/images/awards/award6" },
  { name: "Autocar", src: "/images/awards/award7" },
  { name: "Motobean", src: "/images/awards/award4" },
];

function LogoGroup({ duplicate = false }) {
  return (
    <div className="logo-marquee__group" aria-hidden={duplicate}>
      {logos.map((logo) => (
        <img
          className="logo-marquee__logo"
          key={logo.name}
          src={logo.src}
          alt={duplicate ? "" : logo.name}
        />
      ))}
    </div>
  );
}

export default function AwardsSection() {
  return (
    <section className="logo-marquee-section" aria-label="Media logos">
      <p className="logo-marquee-section__eyebrow">EV MOTORS · IN THE SPOTLIGHT</p>
      <h2>Featured in</h2>

      <div className="logo-marquee">
        <div className="logo-marquee__track">
          <LogoGroup />
          <LogoGroup duplicate />
        </div>
      </div>
    </section>
  );
}