import { useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import logoUrl from './assets/logoCrochetyarn.jpg'
import Home from './Home.jsx'
import About from './About.jsx'


function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen((prev) => !prev)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <div>
      <header className="site-header" role="banner">
  <div className="header-inner">
    <h2 className="brand">
      <Link to="/" aria-label="Go to home">
        <img src={logoUrl} className="brand-logo" />
      </Link>
    </h2>
    <nav className="header-nav" aria-label="Main navigation">
      <button className="hamburger" aria-label="Open menu" aria-expanded={isMenuOpen} aria-controls="mobile-drawer" onClick={toggleMenu}>☰</button>
      <ul className="nav-list">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><a href="#">Contact Us</a></li>
        <li><a href="#">Our Creations</a></li>
      </ul>
    </nav>
  </div>
</header>
      {isMenuOpen && <div className="drawer-overlay" onClick={closeMenu} />}
      <aside id="mobile-drawer" className={`drawer ${isMenuOpen ? 'open' : ''}`} aria-hidden={!isMenuOpen}>
        <div className="drawer-header">
          <span className="drawer-title">Menu</span>
          <button className="drawer-close" aria-label="Close menu" onClick={closeMenu}>×</button>
        </div>
        <nav className="drawer-nav" aria-label="Mobile navigation">
          <ul>
            <li><Link to="/" onClick={closeMenu}>Home</Link></li>
            <li><Link to="/about" onClick={closeMenu}>About Us</Link></li>
            <li><a href="#" onClick={closeMenu}>Contact Us</a></li>
            <li><a href="#" onClick={closeMenu}>Our Creations</a></li>
          </ul>
        </nav>
      </aside>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
      
    </div>
  );
}

export default App;
