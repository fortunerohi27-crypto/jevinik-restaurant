const Gallery = () => {
  return (
    <section className="gallery" id="gallery">
      <div className="gallery-header">
        <div className="section-label">Gallery</div>
        <h2 className="section-title">Food for the <em>Eyes</em></h2>
        <div className="divider"></div>
      </div>
      <div className="gallery-grid">
        <div className="g-item g1">🍲</div>
        <div className="g-item g2">🍚</div>
        <div className="g-item g3 tall">🫕</div>
        <div className="g-item g4">🥩</div>
        <div className="g-item g5">🍢</div>
        <div className="g-item g6">🥤</div>
      </div>
    </section>
  );
};

export default Gallery;