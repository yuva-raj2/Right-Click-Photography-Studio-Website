import React, { useState, useEffect } from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedin,
  FaWhatsapp,
  FaArrowUp,
  FaCheckCircle
} from "react-icons/fa";
import "./Footer.css";

const serviceAreas = ["Coimbatore", "Tiruppur", "Erode", "Ooty", "Pollachi", "Tamil Nadu"];

const trustBadges = [
  { icon: "⭐", text: "Google 4.9★" },
  { icon: "✅", text: "Verified" },
  { icon: "🔒", text: "Secure" }
];

const handleWhatsAppClick = (message, source) => {
  const phoneNumber = "919486119593"; // Client's actual number
  const encodedMessage = encodeURIComponent(`${message} [Source: ${source}]`);
  window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
};

function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // SEO Schema Markup
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "PhotographyStudio",
    "name": "Right Click Photography Studio",
    "telephone": "+91-9486119593",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Coimbatore",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "IN"
    },
    "priceRange": "₹₹",
    "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "200" }
  };

  return (
    <footer className="footer">
      {/* SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      <div className="footer-container">
        {/* 1. Brand & Trust */}
        <div className="footer-col brand-col">
          <h2 className="footer-logo">Right Click</h2>
          <p className="footer-desc">
            Professional wedding, portrait, and event photography. Capturing timeless moments with cinematic storytelling.
          </p>
          
          <div className="trust-badges">
            {trustBadges.map((badge, i) => (
              <div key={i} className="trust-badge">
                <span>{badge.icon}</span> {badge.text}
              </div>
            ))}
          </div>

          <button className="footer-wa-btn" onClick={() => handleWhatsAppClick("Hi! I'd like to discuss a photoshoot.", "Footer Main")}>
            <FaWhatsapp /> Book via WhatsApp
          </button>
        </div>

        {/* 2. Quick Links */}
        <div className="footer-col">
          <h3>Explore</h3>
          <ul className="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#packages">Packages</a></li>
            <li><a href="#testimonials">Reviews</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* 3. Contact & Service Areas */}
        <div className="footer-col">
          <h3>Contact</h3>
          <p className="contact-item">📍 Coimbatore, Tamil Nadu</p>
          <p className="contact-item">📞 <a href="tel:+919486119593">+91 94861 19593</a></p>
          <p className="contact-item">📧 <a href="mailto:rightclickstudio@gmail.com">rightclickstudio@gmail.com</a></p>
          
          <div className="service-areas">
            <h4>Serving</h4>
            <div className="area-tags">
              {serviceAreas.map((area) => <span key={area} className="area-tag">{area}</span>)}
            </div>
          </div>
        </div>

        {/* 4. Socials */}
        <div className="footer-col">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="https://www.instagram.com/tales_of_savio/" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="#" target="_blank" rel="noreferrer"><FaFacebookF /></a>
            <a href="#" target="_blank" rel="noreferrer"><FaYoutube /></a>
            <a href="#" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Right Click Photography Studio. All rights reserved.</p>
        {showBackToTop && (
          <button className="back-to-top" onClick={scrollToTop} aria-label="Back to top">
            <FaArrowUp />
          </button>
        )}
      </div>

      {/* Mobile Sticky CTA */}
      <div className="mobile-sticky-cta">
        <button onClick={() => handleWhatsAppClick("Hi! I'd like to book a photoshoot.", "Mobile Sticky")}>
          <FaWhatsapp /> Book Free Consultation
        </button>
      </div>
    </footer>
  );
}

export default Footer;