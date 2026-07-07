const Navbar = () => {
  return (
    <nav>
      <div className="nav-logo">Jevinik<span>.</span></div>
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#contact" className="nav-cta">Reserve a Table</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;