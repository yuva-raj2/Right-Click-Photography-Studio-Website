import React, { useState } from "react";
import "./Header.css";

// Assets
import BabyPhotography from "../assets/babyphotography.jpg";
import BirthdayCelebration from "../assets/birthdaycelebration.webp";
import Bridal from "../assets/Bridal.jfif";
import ConcertEvent from "../assets/ConcertEvent.jpg";
import CouplePhotoshoot from "../assets/CouplePhotoshoot.webp";
import WeddingCelebration from "../assets/WeddingCelebration.jfif";
import WeddingPhotography from "../assets/WeddingPhotography.jfif";

import video1 from "../assets/brahmin-wedding-photography.webp";
import video2 from "../assets/Bridal-film.jpeg";
import video3 from "../assets/Couple-shoot.jfif";
import video4 from "../assets/Newborn.jfif";
import video5 from "../assets/Birthday-Events.jpg";
import video6 from "../assets/Fashion-photography.jfif";
import video7 from "../assets/ConcertEvents-shoot.jpg";
import video8 from "../assets/Maternity.jfif";
import video9 from "../assets/Travel-shoot.jfif";
import video10 from "../assets/Portrait-Photography.jpg";
import video11 from "../assets/Food-photography.jfif";
import video12 from "../assets/Wedding-Reception.jfif";

function Header() {
  const [videoUrl, setVideoUrl] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    name: "", phone: "", eventType: "wedding", preferredDate: "", message: ""
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleWhatsAppBooking = () => {
    const phoneNumber = "919486119593"; 
    const message = encodeURIComponent("Hi Right Click Photography! 👋\nI'd like to book a photoshoot.\n\nEvent Type: [Wedding/Baby/Event]\nPreferred Date: [DD/MM/YYYY]\nLocation: [City]\n\nPlease share your availability & packages. Thank you! 📸");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    console.log("Booking request:", bookingForm);
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
    setBookingForm({ name: "", phone: "", eventType: "wedding", preferredDate: "", message: "" });
  };

  const videos = [
    { title: "Capturing Timeless Wedding Moments", thumb: video1, url: "https://player.vimeo.com/video/1151933761" },
    { title: "Elegance in Every Frame", thumb: video2, url: "https://player.vimeo.com/video/1151933761" },
    { title: "Love Stories Told Through Our Lens", thumb: video3, url: "https://player.vimeo.com/video/1151933761" },
    { title: "Tiny Moments, Big Memories", thumb: video4, url: "https://player.vimeo.com/video/1151933761" },
    { title: "Celebrating Joyful Moments", thumb: video5, url: "https://player.vimeo.com/video/1151933761" },
    { title: "Style Captured with creativity", thumb: video6, url: "https://player.vimeo.com/video/1151933761" },
    { title: "Energy of Live Events Captured", thumb: video7, url: "https://player.vimeo.com/video/1151933761" },
    { title: "Celebrating Life's Milestones with Style", thumb: video8, url: "https://player.vimeo.com/video/1151933761" },
    { title: "Stories from around the world", thumb: video9, url: "https://player.vimeo.com/video/1151933761" },
    { title: "Personality in Portraits", thumb: video10, url: "https://player.vimeo.com/video/1151933761" },
    { title: "Taste captured in stillness", thumb: video11, url: "https://player.vimeo.com/video/1151933761" },
    { title: "Joyful Celebration of Life's Milestones", thumb: video12, url: "https://player.vimeo.com/video/1151933761" }
  ];

  const packages = [
    { name: "Basic Shoot", price: "₹8,999", features: ["2-hour session", "50+ edited photos", "Digital delivery", "1 location"], cta: "Book Basic" },
    { name: "Premium Wedding", price: "₹24,999", features: ["Full day coverage", "300+ edited photos", "Highlight reel", "Album included", "2 photographers"], cta: "Book Wedding", popular: true },
    { name: "Baby Special", price: "₹5,499", features: ["Newborn session", "Props & costumes", "60+ edited photos", "Parent photos included"], cta: "Book Baby" }
  ];

  return (
    <>
      {/* Floating Action Buttons */}
      <button className="whatsapp-float" onClick={handleWhatsAppBooking} aria-label="Book via WhatsApp">
        <span className="icon">💬</span> <span className="text">Book via WhatsApp</span>
      </button>

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title animate-fade-up">ELEGANCE. EMOTION. EXCELLENCE.</h1>
          <h2 className="hero-subtitle animate-fade-up delay-1">LUXURY PHOTOGRAPHY</h2>
          <p className="hero-location animate-fade-up delay-2">INDIA</p>
          
          <div className="hero-badges animate-fade-up delay-3">
            <div className="badge"><h3>200+</h3><p>Happy Clients</p></div>
            <div className="badge"><h3>5+ Years</h3><p>Experience</p></div>
            <div className="badge"><h3>Premium</h3><p>Quality</p></div>
          </div>

          {/* Fixed: Ensure this button uses the correct class for styling */}
          <button className="hero-cta-btn" onClick={() => scrollToSection('portfolio')}>View Portfolio</button>
        </div>
      </section>

      {/* PACKAGES SECTION - Added id and extra bottom padding to prevent WhatsApp overlap */}
      <section id="packages" className="packages-section" style={{ paddingBottom: '120px' }}>
        <h2 className="section-title">Choose Your Perfect Package</h2>
        <div className="packages-grid">
          {packages.map((pkg, index) => (
            <div key={index} className={`package-card ${pkg.popular ? 'popular' : ''}`}>
              {pkg.popular && <span className="popular-badge">MOST POPULAR</span>}
              <h3>{pkg.name}</h3>
              <div className="package-price">{pkg.price}</div>
              <ul className="package-features">
                {pkg.features.map((feature, i) => <li key={i}>✓ {feature}</li>)}
              </ul>
              <button className="package-cta" onClick={handleWhatsAppBooking}>{pkg.cta} →</button>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="portfolio" className="portfolio-section">
        <h2 className="section-title">Our Work</h2>
        <div className="portfolio-grid">
          {[
            { src: BabyPhotography, title: "Baby Photography", category: "Portrait" },
            { src: BirthdayCelebration, title: "Birthday Celebration", category: "Event" },
            { src: Bridal, title: "Bridal", category: "Wedding" },
            { src: ConcertEvent, title: "Concert Event", category: "Stage" },
            { src: CouplePhotoshoot, title: "Couple Photoshoot", category: "Romantic" },
            { src: WeddingCelebration, title: "Wedding Celebration", category: "Wedding" },
            { src: WeddingPhotography, title: "Wedding Photography", category: "Ceremony" }
          ].map((item, index) => (
            <div className="portfolio-item" key={index}>
              <img src={item.src} alt={item.title} loading="lazy" />
              <div className="portfolio-overlay">
                <h3>{item.title}</h3>
                <p>{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FILM SECTION */}
      <section className="film-section">
        <h2 className="section-title">Cinematic Films</h2>
        <p className="section-subtitle">Relive your memories with our cinematic storytelling</p>
        <div className="film-grid">
          {videos.map((video, index) => (
            <div className="film-card" key={index} onClick={() => setVideoUrl(video.url)}>
              <img src={video.thumb} alt={video.title} loading="lazy" />
              <div className="film-overlay">
                <div className="play-icon">▶</div>
                <h3>{video.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING FORM SECTION - Added id for footer links */}
      <section id="booking" className="booking-section">
        <div className="booking-container">
          <div className="booking-info">
            <h2>Book Your Free Consultation</h2>
            <p>Let's discuss your vision! No obligation • 15-min call • Instant confirmation</p>
            <ul className="booking-benefits">
              <li>✨ Personalized package recommendations</li>
              <li>📍 Location & timing guidance</li>
              <li>💬 Answer all your photography questions</li>
            </ul>
          </div>
          
          <form className="booking-form" onSubmit={handleBookingSubmit}>
            {formSubmitted && <div className="form-success">✅ Thank you! We'll WhatsApp you within 2 hours.</div>}
            
            <div className="form-group">
              <label>Your Name *</label>
              <input type="text" required value={bookingForm.name} onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})} placeholder="e.g., Priya Sharma" />
            </div>
            
            <div className="form-group">
              <label>WhatsApp Number *</label>
              <input type="tel" required value={bookingForm.phone} onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})} placeholder="+91 94861 19593" />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Event Type</label>
                <select value={bookingForm.eventType} onChange={(e) => setBookingForm({...bookingForm, eventType: e.target.value})}>
                  <option value="wedding">💍 Wedding</option>
                  <option value="baby">👶 Baby/Newborn</option>
                  <option value="birthday">🎂 Birthday</option>
                  <option value="couple">💑 Couple Shoot</option>
                  <option value="event">🎉 Corporate Event</option>
                </select>
              </div>
              <div className="form-group">
                <label>Preferred Date</label>
                <input type="date" value={bookingForm.preferredDate} onChange={(e) => setBookingForm({...bookingForm, preferredDate: e.target.value})} />
              </div>
            </div>
            
            <button type="submit" className="booking-cta">Request Consultation →</button>
          </form>
        </div>
      </section>

      {/* VIDEO MODAL */}
      {videoUrl && (
        <div className="video-modal" onClick={() => setVideoUrl(null)}>
          <div className="video-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-video" onClick={() => setVideoUrl(null)}>✕</button>
            <iframe src={`${videoUrl}?autoplay=1`} allow="autoplay; fullscreen" allowFullScreen title="Photography film"></iframe>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;