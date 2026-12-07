
import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-overlay">
          <p className="about-tag">ABOUT EV MOTORS</p>

          <h1>
            DRIVEN BY <span>INNOVATION.</span>
            <br />
            POWERED BY THE FUTURE.
          </h1>

          <p>
            Redefining the way the world moves through
            smarter, cleaner and more powerful electric mobility.
          </p>

          <a href="#about-story" className="about-btn">
            DISCOVER OUR STORY →
          </a>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-story" id="about-story">

        <div className="about-image">
          <img
            src="images/aboutushero.jpg"
            alt="Premium motorcycle"
          />
          <div className="image-label">
            <h3>THE FUTURE IS ELECTRIC</h3>
            <p>Experience a new way to ride.</p>
          </div>
        </div>

        <div className="about-text">
          <p className="section-tag">WHO WE ARE</p>

          <h2>
            More Than Just
            <span> A Ride.</span>
          </h2>

          <p>
            At EV Motors, we believe the future of transportation
            should be exciting, sustainable and accessible to everyone.
          </p>

          <p>
            We are passionate about bringing innovation and
            technology together to create a smarter riding experience.
            Our electric mobility vision focuses on performance,
            modern design and environmental responsibility.
          </p>

          <p>
            From everyday commuting to exciting journeys,
            we aim to make every ride meaningful.
          </p>

          <a href="/motorcycles" className="about-link">
            EXPLORE OUR MOTORCYCLES →
          </a>
        </div>

      </section>

      {/* MISSION AND VISION */}
      <section className="mission-section">

        <div className="mission-card">
          <div className="mission-icon">⚡</div>
          <p className="section-tag">OUR MISSION</p>
          <h2>Moving Towards A Greener Tomorrow.</h2>
          <p>
            Our mission is to make electric mobility a smarter
            everyday choice by combining innovative technology,
            reliable performance and sustainable thinking.
          </p>
        </div>

        <div className="mission-card">
          <div className="mission-icon">🌍</div>
          <p className="section-tag">OUR VISION</p>
          <h2>A World Powered By Clean Energy.</h2>
          <p>
            We envision a future where clean transportation
            transforms everyday journeys and helps create
            a better environment for generations to come.
          </p>
        </div>

      </section>

      {/* WHY CHOOSE US */}
      <section className="why-section">

        <div className="why-heading">
          <p className="section-tag">WHY EV MOTORS</p>
          <h2>
            Experience The <span>Difference.</span>
          </h2>
          <p>
            Innovation meets performance in every journey.
          </p>
        </div>

        <div className="why-grid">

          <div className="why-card">
            <div className="why-icon">⚡</div>
            <h3>Smart Technology</h3>
            <p>
              Modern electric mobility designed with
              intelligent technology.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">🏍</div>
            <h3>Modern Design</h3>
            <p>
              Stylish designs that combine comfort,
              performance and personality.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">🌱</div>
            <h3>Eco Friendly</h3>
            <p>
              Supporting cleaner transportation
              and a sustainable future.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">🛠</div>
            <h3>Customer Support</h3>
            <p>
              Dedicated service and support
              throughout your riding journey.
            </p>
          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="about-cta">

        <div>
          <p className="section-tag">YOUR JOURNEY STARTS HERE</p>

          <h2>
            Ready To Experience
            <span> Electric Freedom?</span>
          </h2>

          <p>
            Discover the next generation of electric mobility
            with EV Motors.
          </p>

          <a href="/motorcycles" className="about-btn">
            EXPLORE OUR BIKES →
          </a>
        </div>

      </section>

    </div>
  );
}


export default AboutUs;
