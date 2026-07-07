const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-text">
        <div className="hero-badge">🌍 Authentic Nigerian Cuisine</div>
        <h1>A <em>Taste</em> of<br/>Home, Every<br/>Day.</h1>
        <p>Experience the rich, bold flavours of Nigeria — from hearty soups to smoky suya — crafted with tradition and love since 1988.</p>
        <div className="hero-buttons">
          <a href="#menu" className="btn-primary">Explore Our Menu</a>
          <a href="#contact" className="btn-secondary">Reserve a Table</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-plate">
          <span className="plate-emoji">🍲</span>
        </div>
        <div className="hero-stat s1">
          <div className="stat-num">35+</div>
          <div className="stat-label">Years of flavour</div>
        </div>
        <div className="hero-stat s2">
          <div className="stat-num">50+</div>
          <div className="stat-label">Signature dishes</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;