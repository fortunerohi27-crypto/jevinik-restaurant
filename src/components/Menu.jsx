import { useState } from 'react';

const menuItems = [
  { name: "Egusi Soup", desc: "Rich ground melon seed soup...", price: "₦4,500", tag: "Bestseller", emoji: "🍲", bg: "linear-gradient(135deg, #F5E6C8, #E8C97A)" },
  { name: "Jollof Rice & Chicken", desc: "The iconic party jollof...", price: "₦3,800", tag: "Fan favourite", emoji: "🍚", bg: "linear-gradient(135deg, #FFDDC1, #FF8C42)" },
  { name: "Peppered Goat Meat", desc: "Slow-cooked goat meat...", price: "₦5,200", tag: "Spicy 🔥", emoji: "🥩", bg: "linear-gradient(135deg, #C8E6C9, #4CAF50)" },
  { name: "Beef Suya Platter", desc: "Northern-style grilled beef...", price: "₦4,000", tag: "Grilled", emoji: "🍢", bg: "linear-gradient(135deg, #FFE0B2, #FF6F00)" },
  { name: "Ofe Onugbu", desc: "Traditional Igbo bitter-leaf soup...", price: "₦4,200", tag: "Traditional", emoji: "🫕", bg: "linear-gradient(135deg, #E8D5B7, #C9A46A)" },
  { name: "Chapman Cocktail", desc: "Nigeria's beloved party drink...", price: "₦1,500", tag: "Signature", emoji: "🥤", bg: "linear-gradient(135deg, #E3F2FD, #1565C0)" }
];

const Menu = () => {
  const [activeTab, setActiveTab] = useState("All");

  return (
    <section className="menu" id="menu">
      <div className="menu-header">
        <div className="section-label">Our Menu</div>
        <h2 className="section-title">Dishes That Tell <em>Our Story</em></h2>
        <div className="divider"></div>
        <p className="section-body" style={{maxWidth: "500px", margin: "0 auto"}}>Bold, rich, and deeply satisfying — our menu celebrates the full breadth of Nigerian culinary heritage.</p>
      </div>

      <div className="menu-tabs">
        {["All", "Soups & Stews", "Rice Dishes", "Grills & Sides", "Drinks"].map(tab => (
          <button key={tab} className={`tab ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>
            {tab}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {menuItems.map((item, i) => (
          <div className="menu-card" key={i}>
            <div className="menu-card-img" style={{background: item.bg}}>{item.emoji}</div>
            <div className="menu-card-body">
              <div className="menu-card-name">{item.name}</div>
              <div className="menu-card-desc">{item.desc}</div>
              <div className="menu-card-footer">
                <div className="menu-price">{item.price}</div>
                <div className="menu-tag">{item.tag}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;