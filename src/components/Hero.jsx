import React from 'react';
import { Search, MapPin, Scissors, Palette, Flower2, Sparkles, Heart, Smile } from 'lucide-react';
import { CITIES, SERVICES_CATEGORIES } from '../data/mockData';
import ThreeCanvas from './ThreeCanvas';

const IconMap = {
  Scissors: Scissors,
  Palette: Palette,
  Flower2: Flower2,
  Sparkles: Sparkles,
  Heart: Heart,
  Smile: Smile
};

export default function Hero({ 
  currentCity, 
  setCurrentCity, 
  searchTerm, 
  setSearchTerm, 
  activeCategory, 
  setActiveCategory 
}) {
  return (
    <section className="hero-section animate-fade-in">
      <div className="hero-grid-container">
        
        {/* Left Side: Content & Search */}
        <div className="hero-left-col">
          <div className="hero-subtitle">Luxury Beauty &amp; Premium Styling Experience</div>
          <h1 className="hero-title font-display" style={{ textTransform: 'none', textAlign: 'left' }}>
            Discover Premium Spas &amp; Salons <span className="gradient-text" style={{ display: 'inline' }}>In Your City</span>
          </h1>
          <p className="hero-desc" style={{ margin: '0 0 32px 0', textAlign: 'left', maxWidth: '100%' }}>
            Royal Glow Studio connects you to award-winning luxury spas, premium styling lounges, and master wellness therapists. 
            Select your city, discover top-rated professionals, and book instantly.
          </p>

          {/* Modern Integrated Search Bar */}
          <div className="search-container glass-panel-glow" style={{ width: '100%', margin: '0 0 20px 0', boxSizing: 'border-box' }}>
            <div className="search-select-wrapper">
              <MapPin size={18} style={{ color: 'var(--primary-gold)' }} />
              <select 
                value={currentCity}
                onChange={(e) => setCurrentCity(e.target.value)}
                className="search-select"
              >
                {CITIES.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <div className="search-input-wrapper">
              <Search size={18} style={{ color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="Search salons, services (e.g. Balayage, Massage, HydraFacial)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Three.js WebGL Canvas */}
        <div className="hero-right-col">
          <ThreeCanvas />
        </div>

      </div>

      {/* Circular Category Quick-Filters */}
      <div className="categories-container" style={{ marginTop: '24px' }}>
        {SERVICES_CATEGORIES.map(category => {
          const IconComponent = IconMap[category.icon] || Sparkles;
          const isActive = activeCategory === category.id;

          return (
            <div 
              key={category.id} 
              className={`category-card ${isActive ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              <div className="category-icon-wrapper">
                <IconComponent size={20} />
              </div>
              <span className="category-name">{category.name}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
