
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="ev-navbar">

      {/* Logo */}
      <Link
        className="ev-navbar__logo"
        to="/"
        onClick={closeMenu}
      >
        EV <span>MOTORS</span>
      </Link>

      {/* Hamburger Button */}
      <button
        className={`ev-navbar__toggle ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="ev-navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Navigation Links */}
      <nav
        id="ev-navigation"
        className={`ev-navbar__links ${menuOpen ? "open" : ""}`}
        aria-label="Main navigation"
      >
        <Link to="/home" onClick={closeMenu}>Home</Link>
        <Link to="/motorcycles" onClick={closeMenu}>Motorcycles</Link>
        <Link to="/cars" onClick={closeMenu}>Cars</Link>
        <Link to="/autos" onClick={closeMenu}>Autos</Link>
        <Link to="/service" onClick={closeMenu}>Service</Link>
        <Link to="/ride" onClick={closeMenu}>Ride</Link>
        <Link to="/AboutUs" onClick={closeMenu}>About Us</Link>
      </nav>

    </header>
  );
}
