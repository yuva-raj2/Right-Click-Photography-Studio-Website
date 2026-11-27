import { useState, useCallback, useMemo } from "react";
import AlbumViewer from "./AlbumViewer";
import "./MyBookComponent.css";

const albums = [
  { id: 1, name: "Childhood Photography", folder: "Child-Photography-Album", prefix: "Child-Photo", count: 6, priceHint: "From ₹5,499", ctaMessage: "Hi! I loved your Childhood Photography style. Can we book a session?", tags: ["Portrait", "Candid", "Studio"] },
  { id: 2, name: "Baby Photography", folder: "Baby-Photography-album", prefix: "Baby-Photos-Page", count: 6, priceHint: "From ₹6,999", ctaMessage: "Hi! I saw your Baby Photography album and would like to book a newborn session.", tags: ["Newborn", "Milestone", "Family"] },
  { id: 3, name: "Playful Childhood", folder: "Playful-Childhood", prefix: "ChildHoodPhoto", count: 6, priceHint: "From ₹5,999", ctaMessage: "Hi! I loved the playful style in your Childhood album.", tags: ["Outdoor", "Fun", "Portrait"] },
  { id: 4, name: "Teenage Photography", folder: "Ambitious-Photos-Teen", prefix: "Teenage-Ambitious-Photos", count: 6, priceHint: "From ₹7,499", ctaMessage: "Hi! I'm interested in a teenage portrait session.", tags: ["Portrait", "Graduation", "Creative"] },
  { id: 6, name: "Wedding & Marriage", folder: "Love-Commitment-Photography-Album", prefix: "Marriage-Album-Pic", count: 6, priceHint: "From ₹24,999", ctaMessage: "Hi! I loved your Wedding Photography style. Can we discuss packages?", tags: ["Candid", "Traditional", "Wedding"], popular: true },
  { id: 7, name: "Family Photoshoot", folder: "Family-Photoshoot-Album", prefix: "Family-Photo-Shoot-Picture", count: 6, priceHint: "From ₹8,999", ctaMessage: "Hi! I'd like to book a family photoshoot.", tags: ["Group", "Outdoor", "Family"] },
  { id: 8, name: "Senior Portrait", folder: "Wisdom-Years-Album", prefix: "Wisdom-Years-Album-Photo", count: 6, priceHint: "From ₹6,499", ctaMessage: "Hi! I'm interested in a senior portrait session.", tags: ["Portrait", "Legacy", "Creative"] }
];

const handleWhatsAppBooking = (message, albumName) => {
  const phoneNumber = "919486119593"; 
  const encodedMessage = encodeURIComponent(`${message} [Source: ${albumName}]`);
  window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
};

function MyBookComponent() {
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [loadingAlbum, setLoadingAlbum] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const buildPhotos = useCallback((album) => {
    return Array.from({ length: album.count }, (_, i) => `/assets/${album.folder}/${album.prefix}-${i + 1}.jpg`);
  }, []);

  const openAlbum = useCallback((album) => {
    setLoadingAlbum(album.id);
    const cover = `/assets/${album.folder}/${album.prefix}-1.jpg`;
    const img = new Image();
    img.src = cover;
    img.onload = () => {
      setSelectedAlbum({ ...album, cover, photos: buildPhotos(album) });
      setLoadingAlbum(null);
    };
    img.onerror = () => {
      setSelectedAlbum({ ...album, cover: "/assets/fallback-album.jpg", photos: buildPhotos(album) });
      setLoadingAlbum(null);
    };
  }, [buildPhotos]);

  // 🆕 Working Filter Logic
  const filteredAlbums = useMemo(() => {
    if (activeFilter === "All") return albums;
    return albums.filter(album => album.tags.some(tag => tag.toLowerCase().includes(activeFilter.toLowerCase())));
  }, [activeFilter]);

  const schemaMarkup = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "name": "Right Click Photography Studio - Portfolio Albums",
    "image": albums.map(album => ({ "@type": "ImageObject", "name": album.name, "contentUrl": `/assets/${album.folder}/${album.prefix}-1.jpg` }))
  }), []);

  return (
    <section className="album-section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }} />

      <div className="album-header">
        <h2 className="album-title">Our Photography Albums</h2>
        <p className="album-subtitle">Explore our curated collections of timeless moments</p>
        
        <div className="album-filters">
          {["All", "Wedding", "Baby", "Family", "Portrait"].map((tag) => (
            <button
              key={tag}
              className={`filter-tag ${activeFilter === tag ? "active" : ""}`}
              onClick={() => setActiveFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="album-container">
        {filteredAlbums.map((album) => {
          const cover = `/assets/${album.folder}/${album.prefix}-1.jpg`;
          const isLoading = loadingAlbum === album.id;

          return (
            <article
              key={album.id}
              className={`album-card ${album.popular ? 'popular' : ''}`}
              onClick={() => !isLoading && openAlbum(album)}
            >
              {album.popular && <span className="popular-badge">⭐ MOST BOOKED</span>}

              <div className="album-image-wrapper">
                {isLoading ? (
                  <div className="album-loading"><div className="loading-spinner"></div></div>
                ) : (
                  <img src={cover} alt={`${album.name} album cover`} loading="lazy" />
                )}
                
                <div className="album-overlay">
                  <button className="overlay-btn view-btn" onClick={(e) => { e.stopPropagation(); openAlbum(album); }}>
                    👁️ View Album
                  </button>
                  <button className="overlay-btn book-btn" onClick={(e) => { e.stopPropagation(); handleWhatsAppBooking(album.ctaMessage, album.name); }}>
                    💬 Book Now
                  </button>
                </div>
              </div>

              <div className="album-info">
                <h3>{album.name}</h3>
                <div className="album-tags">
                  {album.tags.slice(0, 2).map((tag) => <span key={tag} className="tag">{tag}</span>)}
                </div>
                <div className="album-cta-row">
                  <span className="price-hint">{album.priceHint}</span>
                  <button className="quick-book-btn" onClick={(e) => { e.stopPropagation(); handleWhatsAppBooking(album.ctaMessage, album.name); }}>
                    Get Quote →
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="album-section-cta">
        <div className="cta-content">
          <h3>✨ Love a Style? Let's Create Yours</h3>
          <p>Get a personalized quote + free consultation for your dream photoshoot.</p>
        </div>
        <div className="cta-buttons">
          <button className="cta-whatsapp" onClick={() => handleWhatsAppBooking("Hi! I browsed your portfolio and would like to discuss a photoshoot.", "Gallery Bottom CTA")}>
            💬 Chat on WhatsApp
          </button>
          <a href="#packages" className="cta-link">View All Packages →</a>
        </div>
      </div>

      {selectedAlbum && (
        <AlbumViewer album={selectedAlbum} onClose={() => setSelectedAlbum(null)} onBookNow={() => handleWhatsAppBooking(selectedAlbum.ctaMessage, selectedAlbum.name)} />
      )}
    </section>
  );
}

export default MyBookComponent;