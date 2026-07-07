const About = () => {
  return (
    <section className="about" id="about">
      <div>
        <div className="section-label">Our Story</div>
        <h2 className="section-title">More Than a Meal — <em>A Tradition.</em></h2>
        <div className="divider"></div>
        <p className="section-body">Founded in the heart of Lagos, Jevinik has been serving authentic Nigerian cuisine since 1988. What began as a humble family kitchen has grown into one of Nigeria's most beloved restaurant brands — without ever losing the warmth, soul, or spice that started it all.</p>
        <p className="section-body" style={{marginTop: "1rem"}}>Every dish on our menu tells a story — of grandmother's kitchens, village celebrations, and the vibrant energy of Nigerian culture. We cook with pride, passion, and plenty of pepper.</p>
        
        <div className="about-features">
          <div className="feat-card">
            <div className="feat-icon">🌿</div>
            <div className="feat-title">Fresh Ingredients</div>
            <div className="feat-desc">Locally sourced, market-fresh produce every morning.</div>
          </div>
          <div className="feat-card">
            <div className="feat-icon">👩‍🍳</div>
            <div className="feat-title">Expert Chefs</div>
            <div className="feat-desc">Trained in traditional Nigerian cooking methods.</div>
          </div>
          <div className="feat-card">
            <div className="feat-icon">🫙</div>
            <div className="feat-title">Secret Recipes</div>
            <div className="feat-desc">Family recipes passed down through generations.</div>
          </div>
          <div className="feat-card">
            <div className="feat-icon">🎉</div>
            <div className="feat-title">Special Events</div>
            <div className="feat-desc">Catering and private dining for any occasion.</div>
          </div>
        </div>
      </div>
      <div className="about-img-side">
        <div className="about-img-block">
          <span className="big-emoji">🥘</span>
          <p>"Food is the ingredient that binds us together — and at Jevinik, every plate is made with that belief."</p>
        </div>
        <div className="about-stats">
          <div className="astat"><div className="astat-num">12</div><div className="astat-label">Locations</div></div>
          <div className="astat"><div className="astat-num">500k+</div><div className="astat-label">Happy guests</div></div>
          <div className="astat"><div className="astat-num">1988</div><div className="astat-label">Est. since</div></div>
          <div className="astat"><div className="astat-num">50+</div><div className="astat-label">Menu items</div></div>
        </div>
      </div>
    </section>
  );
};

export default About;