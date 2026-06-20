import React, { useState } from 'react';
import { Star, Heart, ArrowRight } from 'lucide-react';

export default function SalonCard({ 
  salon, 
  onClick, 
  isFavorite, 
  toggleFavorite 
}) {
  const [cardStyle, setCardStyle] = useState({});
  const [glareStyle, setGlareStyle] = useState({ opacity: 0 });

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavorite(salon.id);
  };

  // 3D Parallax Mouse Handlers
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left; // cursor position within element
    const y = e.clientY - box.top;
    
    // Normalize coordinates relative to center (dx and dy from -0.5 to 0.5)
    const xc = box.width / 2;
    const yc = box.height / 2;
    const dx = x - xc;
    const dy = y - yc;
    
    // Calculate tilt angles (max tilt is 6 degrees on X and Y)
    const tiltX = (dy / yc) * -6;
    const tiltY = (dx / xc) * 6;
    
    // Glare position percentage
    const glarePercentX = (x / box.width) * 100;
    const glarePercentY = (y / box.height) * 100;

    setCardStyle({
      transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.025, 1.025, 1.025)`,
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.6), 0 0 25px rgba(102, 252, 241, 0.05)',
      transition: 'transform 0.05s ease-out, box-shadow 0.05s ease-out'
    });

    setGlareStyle({
      background: `radial-gradient(circle at ${glarePercentX}% ${glarePercentY}%, rgba(255, 255, 255, 0.08) 0%, transparent 60%)`,
      opacity: 1
    });
  };

  const handleMouseLeave = () => {
    setCardStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      boxShadow: 'none',
      transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
    });
    setGlareStyle({
      opacity: 0,
      transition: 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
    });
  };

  // Group unique service categories for this salon
  const uniqueCategories = [...new Set(salon.services.map(s => s.category))];

  const categoryLabels = {
    hair: 'Hair',
    makeup: 'Makeup',
    spa: 'Spa',
    nails: 'Nails',
    facial: 'Facial',
    grooming: 'Grooming'
  };

  return (
    <div 
      className="salon-card glass-panel" 
      onClick={onClick}
      style={{ ...cardStyle, position: 'relative', overflow: 'hidden' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D Reflection Glare Overlay */}
      <div 
        className="card-glare-overlay" 
        style={{
          ...glareStyle,
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          zIndex: 5,
          borderRadius: 'inherit'
        }}
      />

      <div 
        className="salon-card-image" 
        style={{ background: salon.imageTheme || 'linear-gradient(135deg, #1f2833, #0b0c10)' }}
      >
        <div className="salon-image-overlay">
          <span className="salon-badge-city">{salon.city}</span>
          <button 
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={handleFavoriteClick}
            aria-label="Add to favorites"
            style={{ zIndex: 10 }} // Keep button clickable above glare
          >
            <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="salon-card-image-bg">
          <span className="salon-card-logo">{salon.name.split(' ')[0]}</span>
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', opacity: 0.7 }}>
            EST. 2020
          </span>
        </div>
      </div>

      <div className="salon-card-body">
        <div className="salon-card-header">
          <h3 className="salon-card-name">{salon.name}</h3>
          <span className="salon-card-price">{salon.priceCategory}</span>
        </div>

        <div className="salon-card-meta">
          <div className="salon-card-rating">
            <Star size={14} fill="currentColor" />
            <span>{salon.rating.toFixed(1)}</span>
          </div>
          <span>•</span>
          <span>{salon.reviewsCount} reviews</span>
          <span>•</span>
          <span style={{ color: 'var(--primary-gold)' }}>{salon.workingHours.split(' ')[0]} - {salon.workingHours.split(' ').slice(-2).join(' ')}</span>
        </div>

        <p className="salon-card-desc">{salon.description}</p>

        <div className="salon-card-tags">
          {uniqueCategories.map(cat => (
            <span key={cat} className="salon-tag">
              {categoryLabels[cat] || cat}
            </span>
          ))}
        </div>

        <div className="flex-between mt-4" style={{ borderTop: '1px solid var(--border-light)', paddingTop: '12px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{salon.address.split(',')[1] || salon.address}</span>
          <span className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem', gap: '4px' }}>
            Book <ArrowRight size={12} />
          </span>
        </div>
      </div>
    </div>
  );
}
