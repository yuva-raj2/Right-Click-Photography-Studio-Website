import React, { useState } from "react";
import { Link } from "react-router-dom"; // Import Link for smooth routing
import ImageLogo from "../assets/Right-Click-Logo.png";
import "./NavBar.css";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="navigation-bar">
      <nav className="navbar">
        
        {/* Logo */}
        <Link to="/" className="logo-container" onClick={() => setMenuOpen(false)}>
          <img className="logo" src={ImageLogo} alt="Right Click Photography" />
          <span className="brand-name">Right Click</span>
        </Link>

        {/* Desktop Navigation Links */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/#about" onClick={() => setMenuOpen(false)}>About</Link></li>
          <li><Link to="/#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</Link></li>
          
          {/* Future Backend Links */}
          <li><Link to="/client-portal" className="login-link" onClick={() => setMenuOpen(false)}>Client Login</Link></li>
        </ul>

        {/* CTA Button */}
        <Link to="/#book" className="book-now-btn" onClick={() => setMenuOpen(false)}>
          Book Now
        </Link>

        {/* Hamburger Icon */}
        <div className={`menu-toggle ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

      </nav>
    </div>
  );
}

export default NavBar;