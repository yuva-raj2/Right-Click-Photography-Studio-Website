import React from 'react';
import './Testimonials.css';

const testimonialsData = [
  {
    id: 1,
    name: "Priya & Arjun",
    event: "Wedding Photography",
    text: "Our wedding photos were breathtaking! The team captured every emotion perfectly. From the mehendi to the reception, not a single moment was missed.",
    rating: 5,
    avatar: "/assets/Love-Commitment-Photography-Album/Marriage-Album-Pic-3.jpg",
    location: "Coimbatore"
  },
  {
    id: 2,
    name: "Ananya K.",
    event: "Newborn Photoshoot",
    text: "So patient and gentle with our newborn! The photos are precious memories we'll cherish forever. The editing was magical and delivery was faster than promised.",
    rating: 5,
    avatar: "/assets/Love-Commitment-Photography-Album/Marriage-Album-Pic-5.jpg",
    location: "Tiruppur"
  },
  {
    id: 3,
    name: "Rahul Events Co.",
    event: "Corporate Event Coverage",
    text: "Professional, punctual, and incredible attention to detail. Our clients loved the gallery! Will definitely book for our next conference.",
    rating: 5,
    avatar: "/assets/Love-Commitment-Photography-Album/Marriage-Album-Pic-6.jpg",
    location: "Coimbatore"
  },
  {
    id: 4,
    name: "Meera & Vikram",
    event: "Couple Pre-Wedding",
    text: "They made us feel so comfortable in front of the camera! The outdoor shoot at sunset was pure magic. Can't wait to see our wedding photos!",
    rating: 5,
    avatar: "/assets/Love-Commitment-Photography-Album/Marriage-Album-Pic-1.jpg",
    location: "Ooty"
  }
];

const StarRating = ({ rating }) => (
  <div className="star-rating" aria-label={`${rating} out of 5 stars`}>
    {[...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? "star filled" : "star"}>
        {i < rating ? "★" : "☆"}
      </span>
    ))}
  </div>
);

const handleWhatsAppClick = (message) => {
  const phoneNumber = "919486119593"; 
  window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
};

function Testimonials() {
  // SEO Schema Markup
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "PhotographyStudio",
    "name": "Right Click Photography Studio",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "200"
    },
    "review": testimonialsData.map(t => ({
      "@type": "Review",
      "author": { "@type": "Person", "name": t.name },
      "reviewRating": { "@type": "Rating", "ratingValue": t.rating, "bestRating": "5" },
      "reviewBody": t.text
    }))
  };

  return (
    <section className="testimonials-section">
      {/* Fix for React Schema Rendering */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      
      <div className="testimonials-container">
        <div className="testimonials-header">
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">Real stories from happy families & businesses across Tamil Nadu</p>
          
          <div className="aggregate-badge">
            <span className="aggregate-score">4.9</span>
            <div className="aggregate-stars">
              <StarRating rating={5} />
              <span className="aggregate-count">Based on 200+ reviews</span>
            </div>
          </div>
        </div>

        <div className="testimonial-grid">
          {testimonialsData.map((t, index) => (
            <article key={t.id} className="testimonial-card" style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="testimonial-author">
                {t.avatar ? (
                  <img src={t.avatar} alt={t.name} className="author-avatar" loading="lazy" />
                ) : (
                  <div className="author-avatar placeholder">{t.name.charAt(0)}</div>
                )}
                <div className="author-info">
                  <strong className="author-name">{t.name}</strong>
                  <span className="author-event">{t.event}</span>
                  <span className="author-location">📍 {t.location}</span>
                </div>
              </div>

              <div className="testimonial-rating">
                <StarRating rating={t.rating} />
              </div>

              <p className="testimonial-text">"{t.text}"</p>

              <button className="testimonial-cta" onClick={() => handleWhatsAppClick(`Hi! I saw ${t.name}'s ${t.event} review and would like to book a similar session.`)}>
                Book Similar Shoot 💬
              </button>
            </article>
          ))}
        </div>

        <div className="testimonials-cta">
          <div className="cta-content">
            <h3>Ready to Create Your Memories?</h3>
            <p>Join 200+ happy clients who trusted us with their special moments.</p>
          </div>
          <div className="cta-buttons">
            <button className="cta-primary" onClick={() => handleWhatsAppClick("Hi! I'd like to book a photoshoot.")}>
              💬 Book via WhatsApp
            </button>
            <a href="#portfolio" className="cta-secondary">View Portfolio →</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;