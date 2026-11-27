import React, { useState, useEffect, useRef } from "react";
import "./Information.css";

// 🆕 FIX: Moved outside to prevent re-render resets
const AnimatedCounter = ({ value, isVisible }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (!isVisible) return;
    const target = parseInt(value.replace(/\D/g, '')) || 1;
    let start = 0;
    const duration = 1500;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isVisible, value]);
  
  return <span>{value.replace(/\d+/, count)}</span>;
};

const contentData = [
  {
    id: "trust",
    title: "Trusted Photography in Coimbatore",
    text: "Right Click Photography Studio is dedicated to capturing life's most meaningful moments. We specialize in weddings, portraits, and commercial shoots with a strong focus on cinematic storytelling."
  },
  {
    id: "vision",
    title: "Visual Storytelling & Emotion",
    text: "Photography is more than just images — it’s about capturing emotion and light. Our photographers craft powerful visual narratives that highlight personality and authentic moments."
  },
  {
    id: "delivery",
    title: "Premium Quality, Fast Delivery",
    text: "We understand that every captured moment matters. Our efficient workflow ensures a quick turnaround time while maintaining high-end, magazine-quality editing standards."
  }
];

const statsData = [
  { number: "200+", label: "Happy Clients", icon: "😊" },
  { number: "5+", label: "Years Experience", icon: "🏆" },
  { number: "500+", label: "Events Covered", icon: "🎉" },
  { number: "24h", label: "Quick Response", icon: "⚡" }
];

const miniPortfolio = [
  { src: "/assets/Bharatanatyam/Bharatanatyam-Girl.jpg", alt: "Bharatanatyam", category: "Cultural" },
  { src: "/assets/Love-Commitment-Photography-Album/Marriage-Album-Pic-1.jpg", alt: "Wedding", category: "Wedding" },
  { src: "/assets/Baby-Photography-album/Baby-Photos-Page-2.jpg", alt: "Newborn", category: "Baby" }
];

function Information() {
  const [visibleStats, setVisibleStats] = useState([]);
  const statsRef = useRef(null);

  const handleWhatsAppClick = (message) => {
    const phoneNumber = "919486119593"; 
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          statsData.forEach((_, index) => {
            setTimeout(() => setVisibleStats(prev => [...prev, index]), index * 200);
          });
        }
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="info-section">
      {/* Main Content Grid */}
      <div className="info-container">
        <div className="info-image-wrapper">
          <img
            src="/assets/Bharatanatyam/Bharatanatyam-Girl.jpg"
            alt="Bharatanatyam performance captured by Right Click Studio"
            loading="lazy"
          />
          <div className="image-overlay-actions">
            <button className="action-btn primary" onClick={() => handleWhatsAppClick("Hi! I'd like to book a session.")}>
              💬 Quick Book
            </button>
            <button className="action-btn secondary" onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}>
              🖼️ Gallery
            </button>
          </div>
        </div>

        <div className="info-content">
          <h2 className="section-heading">Capturing Life's Masterpieces</h2>
          <div className="info-cards">
            {contentData.map((item) => (
              <div className="info-card" key={item.id}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Authority Section (Stats + Trust) */}
      <div className="authority-section" ref={statsRef}>
        <div className="stats-grid">
          {statsData.map((stat, index) => (
            <div key={index} className={`stat-card ${visibleStats.includes(index) ? 'visible' : ''}`}>
              <span className="stat-icon">{stat.icon}</span>
              <div className="stat-number"><AnimatedCounter value={stat.number} isVisible={visibleStats.includes(index)} /></div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mini Portfolio Teaser */}
      <div className="mini-portfolio-section">
        <div className="mini-header">
          <h2>A Glimpse of Our Work</h2>
          <p>Love what you see? Let's create something beautiful together.</p>
        </div>
        <div className="mini-grid">
          {miniPortfolio.map((item, index) => (
            <div key={index} className="mini-card">
              <img src={item.src} alt={item.alt} loading="lazy" />
              <div className="mini-overlay">
                <span className="mini-tag">{item.category}</span>
                <button onClick={() => handleWhatsAppClick(`Hi! I loved your ${item.category} photography.`)}>
                  Book Similar →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Information;