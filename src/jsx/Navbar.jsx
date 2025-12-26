import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../css/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isTop, setIsTop] = useState(true);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => {
      setIsTop(window.scrollY < 10);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ================= DESKTOP ================= */}
      <header className={`navbar ${isTop ? "is-top" : ""}`}>
        <div className="navbar-inner container">
          <Link to="/" className="navbar-logo">
            <img src="/logos/2.png" alt="Logo ULM" />
          </Link>

          <nav className="navbar-links">
            <Link to="/" className="navbar-link">Inicio</Link>
            <Link to="/servicios" className="navbar-link">Servicios</Link>
            <Link to="/nosotros" className="navbar-link">Nosotros</Link>
            <Link to="/contacto" className="navbar-link navbar-cta">
              Contacto
            </Link>
          </nav>
        </div>
      </header>

      {/* ================= MOBILE ================= */}
      <header className="navbar-mobile">
        <div className="navbar-mobile-inner">
          <Link to="/" className="navbar-mobile-logo" onClick={closeMenu}>
            <img src="/logos/2.png" alt="ULM" />
          </Link>

          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <nav className={`mobile-menu ${menuOpen ? "show" : ""}`}>
          <Link to="/" onClick={closeMenu}>Inicio</Link>
          <Link to="/servicios" onClick={closeMenu}>Servicios</Link>
          <Link to="/nosotros" onClick={closeMenu}>Nosotros</Link>
          <Link to="/contacto" onClick={closeMenu}>Contacto</Link>
        </nav>
      </header>

      {/* OVERLAY */}
      <div
        className={`menu-overlay ${menuOpen ? "show" : ""}`}
        onClick={closeMenu}
      />
    </>
  );
}

export default Navbar;
