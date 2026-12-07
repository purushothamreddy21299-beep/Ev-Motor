import { useEffect, useState } from "react";
import "./Ride.css";

const rideHighlights = [
  {
    number: "01",
    title: "Quiet power",
    text: "Smooth electric acceleration makes city rides feel calm and responsive.",
  },
  {
    number: "02",
    title: "Made for everyday",
    text: "A comfortable riding position and simple controls make every trip feel natural.",
  },
  {
    number: "03",
    title: "More time on the road",
    text: "Plan your route around your day, with charging that fits your routine.",
  },
];

function getToday() {
  const date = new Date();
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
}

function RideBooking() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [status, setStatus] = useState("form");

  useEffect(() => {
    if (status !== "loading") return undefined;

    const timer = window.setTimeout(() => setStatus("confirmed"), 3000);
    return () => window.clearTimeout(timer);
  }, [status]);

  function submitBooking(event) {
    event.preventDefault();
    setStatus("loading");
  }

  function resetBooking() {
    setStatus("form");
  }

  const bookingDate =
    date && new Date(`${date}T12:00:00`).toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  return (
    <section className="ride-booking" id="book-a-ride">
      <div className="ride-booking__intro">
        <p className="ride-eyebrow">BOOK A TEST RIDE</p>
        <h2>Pick a time. Feel the ride.</h2>
        <p>
          Choose a day and time to plan your EV Motors test ride. We’ll show
          your booking confirmation right here.
        </p>
      </div>

      <div className="ride-booking__card">
        {status === "form" && (
          <form className="ride-booking__form" onSubmit={submitBooking}>
            <label>
              Choose a day
              <input
                type="date"
                value={date}
                min={getToday()}
                onChange={(event) => setDate(event.target.value)}
                required
              />
            </label>

            <label>
              Choose a time
              <input
                type="time"
                value={time}
                onChange={(event) => setTime(event.target.value)}
                required
              />
            </label>

            <button className="ride-button" type="submit">
              Book my ride <span aria-hidden="true">↗</span>
            </button>

            <small>
              Demo booking only. Connect a booking service to save real
              appointments.
            </small>
          </form>
        )}

        {status === "loading" && (
          <div className="ride-booking__loading" role="status" aria-live="polite">
            <div className="ride-loader">
              <span className="ride-loader__needle" />
              <span className="ride-loader__hub" />
            </div>
            <p className="ride-eyebrow">GETTING YOUR RIDE READY</p>
            <h3>Finding your open road…</h3>
            <span>Your booking is being prepared.</span>
          </div>
        )}

        {status === "confirmed" && (
          <div className="ride-confirmation" role="status" aria-live="polite">
            <div className="ride-confirmation__check" aria-hidden="true">
              ✓
            </div>
            <p className="ride-eyebrow">RIDE BOOKED · DEMO</p>
            <h3>Your ride is ready.</h3>
            <p className="ride-confirmation__date">
              {bookingDate} · {time}
            </p>

            <div className="ride-map" aria-label="Animated test ride route">
              <div className="ride-map__road ride-map__road--one" />
              <div className="ride-map__road ride-map__road--two" />
              <div className="ride-map__route">
                <span className="ride-map__start">START</span>
                <span className="ride-map__finish">RIDE</span>
              </div>

              <svg
                className="ride-map__bike"
                viewBox="0 0 80 48"
                role="img"
                aria-label="Electric motorcycle travelling along the route"
              >
                <circle cx="17" cy="34" r="10" />
                <circle cx="63" cy="34" r="10" />
                <path d="M17 34h18l12-18h11l5 18M35 34l-8-17h13l7 17M46 16h-9" />
                <path d="M46 15h12l6 5" />
              </svg>
            </div>

            <p className="ride-confirmation__note">
              This is a front-end demo confirmation. No appointment has been
              sent or saved.
            </p>

            <button
              className="ride-booking__edit"
              type="button"
              onClick={resetBooking}
            >
              Choose another time
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default function Ride() {
  return (
    <main className="ev-ride-page">
      <section className="ride-hero">
        <div className="ride-hero__image" aria-hidden="true" />
        <div className="ride-hero__content">
          <p className="ride-eyebrow">EV MOTORS · THE RIDE</p>
          <h1>Take the long way home.</h1>
          <p>
            Discover the lighter, quieter feeling of electric riding.
            Thoughtful design and responsive power make every trip part of the
            experience.
          </p>
          <a className="ride-button" href="#book-a-ride">
            Book a test ride <span aria-hidden="true">↗</span>
          </a>
        </div>
        <span className="ride-hero__caption">QUIET POWER. OPEN ROAD.</span>
      </section>

      <section className="ride-intro">
        <p className="ride-eyebrow">MADE TO MOVE WITH YOU</p>
        <h2>Good rides make ordinary days better.</h2>
        <p>
          A quick trip across town or a longer ride out of the city: electric
          riding brings smooth performance and a fresh perspective to the road
          ahead.
        </p>
      </section>

      <section className="ride-highlights" aria-label="Ride highlights">
        {rideHighlights.map((item) => (
          <article className="ride-highlight" key={item.number}>
            <span>{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <section className="ride-feature">
        <div className="ride-feature__visual">
          <img
            src="/images/second-bike.jpg"
            alt="Electric motorcycle ready for a ride"
            loading="lazy"
          />
          <span>YOUR ROAD. YOUR RHYTHM.</span>
        </div>

        <div className="ride-feature__copy">
          <p className="ride-eyebrow">FEEL THE DIFFERENCE</p>
          <h2>Every ride starts with a little more possibility.</h2>
          <p>
            No gears to manage and no engine noise to compete with the moment.
            Just clear controls, smooth power, and the freedom to focus on the
            journey.
          </p>
          <a className="ride-text-link" href="/motorcycles">
            Find your motorcycle <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <RideBooking />
    </main>
  );
}