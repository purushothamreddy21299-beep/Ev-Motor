import { useState } from "react";
import "./Footer.css";

const channels = [
  {
    name: "WhatsApp",
    detail: "Chat with our team",
    href: "https://wa.me/91XXXXXXXXXX",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 11.7a8 8 0 0 1-11.8 7L4 20l1.3-4A8 8 0 1 1 20 11.7Z" />
        <path d="M9 8.5c.2-.5.5-.5.8-.5h.4c.2 0 .3.1.4.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .3-.1.8-.4 1.1-.4.4-1 .6-1.6.5-1-.1-2.4-.7-3.8-1.9-1.1-1-2-2.4-2.2-3.4-.2-.8 0-1.5.4-2Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    detail: "Follow our rides",
    href: "https://www.instagram.com/youraccount",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle className="social-icon__dot" cx="17.7" cy="6.7" r="1" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    detail: "Watch EV Motors",
    href: "https://www.youtube.com/@yourchannel",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="4" />
        <path className="social-icon__filled" d="m10 9 5 3-5 3z" />
      </svg>
    ),
  },
  {
    name: "Contact",
    detail: "evmotors@gmail.com",
    href: "mailto:evmotors@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    detail: "Join our community",
    href: "https://www.facebook.com/yourpage",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h1.7V1.4C17 1.2 16 1 14.5 1 11.4 1 9.5 2.9 9.5 6.3V9H6v4h3.5v8Z" />
      </svg>
    ),
  },
];

function WheelIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="19" />
      <circle cx="24" cy="24" r="5" />
      <path d="M24 5v14M24 29v14M5 24h14M29 24h14M10.6 10.6l9.9 9.9m7 7 9.9 9.9m0-26.8-9.9 9.9m-7 7-9.9 9.9" />
    </svg>
  );
}

export default function Footer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <footer className="site-footer">
        <div className="site-footer__main">
          <div className="site-footer__identity">
            <a className="site-footer__brand" href="/">
              <span aria-hidden="true">⚡</span> EV MOTORS
            </a>
            <p>Electric rides for the roads ahead.</p>
          </div>

          <nav className="site-footer__links" aria-label="Footer navigation">
            <a href="/">Home</a>
            <a href="/motorcycles">Motorcycles</a>
            <a href="/cars">Cars</a>
          </nav>

          <div className="site-footer__contact">
            <span>CONTACT</span>
            <a href="mailto:evmotors@gmail.com">evmotors@gmail.com</a>
            <a href="tel:+910000000000">+91 00000 00000</a>
            <p>Rajahmundry, Andhra Pradesh, India</p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} EV Motors</span>
          <span>Designed for a brighter everyday.</span>
        </div>
      </footer>

      <div className="social-wheel">
        {isOpen && (
          <section
            className="social-wheel__panel"
            id="social-wheel-panel"
            aria-label="EV Motors contact and social links"
          >
            <div className="social-wheel__heading">
              <div>
                <span>STAY CONNECTED</span>
                <h2>Let’s talk electric.</h2>
              </div>

              <button
                className="social-wheel__close"
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close contact menu"
              >
                ×
              </button>
            </div>

            <div className="social-wheel__list">
              {channels.map((channel) => (
                <a
                  className="social-wheel__link"
                  href={channel.href}
                  key={channel.name}
                  target={channel.name === "Contact" ? undefined : "_blank"}
                  rel={channel.name === "Contact" ? undefined : "noreferrer"}
                >
                  <span className="social-wheel__icon">{channel.icon}</span>
                  <span className="social-wheel__copy">
                    <strong>{channel.name}</strong>
                    <small>{channel.detail}</small>
                  </span>
                  <span className="social-wheel__arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

        <button
          className={`social-wheel__toggle${isOpen ? " is-open" : ""}`}
          type="button"
          aria-label={isOpen ? "Close contact menu" : "Open contact menu"}
          aria-expanded={isOpen}
          aria-controls="social-wheel-panel"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="wheel-smoke" aria-hidden="true" />
          <WheelIcon />
        </button>
      </div>
    </>
  );
}