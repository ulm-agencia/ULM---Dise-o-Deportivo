import "../css/App.css";
import { Routes, Route, Link } from "react-router-dom";

import Servicios from "./Servicios.jsx";
import Proyectos from "./Proyectos.jsx";
import Nosotros from "./Nosotros.jsx";
import Contacto from "./Contacto.jsx";
import ServicioDetalle from "./ServicioDetalle";
import Navbar from "./Navbar";

import { useState, useEffect } from "react";

const slides = [
  "https://i.pinimg.com/1200x/19/ff/de/19ffde205dd0cb0b7fe21817262b82fd.jpg",
  "https://i.pinimg.com/1200x/f0/9a/bf/f09abf7b5698cb7c0a5ebe8b140dbf1e.jpg",
  "https://i.pinimg.com/736x/6c/c0/c7/6cc0c71c3145ad8aaf50dd19d3c43d3d.jpg",
  "https://i.pinimg.com/1200x/4d/04/27/4d0427bbecec45d8e70f7cf980eef905.jpg"
];

function Home() {
  const logos = [
  "/logos/3.png",
  "/logos/4.png",
  "/logos/5.png",
  "/logos/6.png"
];

const [currentLogo, setCurrentLogo] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentLogo(prev => (prev + 1) % logos.length);
  }, 3000); // 3 segundos por logo
  return () => clearInterval(interval);
}, []);

  return (
    <main>
      <section className="hero">
        <div className="hero-slider">
          <div className="slide-track">
            {[...slides, ...slides].map((url, index) => (
              <div
                key={index}
                className="slide"
                style={{ backgroundImage: `url('${url}')` }}
              ></div>
            ))}
          </div>
        </div>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>Diseño que ordena, comunica y vende</h1>
          <p>
            Somos ULM, una agencia de diseño enfocada en marcas deportivas y proyectos con identidad.
          </p>
          <Link to="/servicios">
            <button className="btn">Ver Servicios</button>
          </Link>
        </div>
      </section>

      <section className="agency-section">
  <div className="container agency-content">
    {/* Carrusel de logos */}
<div className="logo-carousel">
  {logos.map((logo, index) => (
    <img
      key={index}
      src={logo}
      alt="Logo ULM"
      className={`logo-item ${index === currentLogo ? "active" : ""}`}
    />
  ))}
</div>


    {/* Texto explicativo */}
    <div className="agency-text">
      <h2>Qué hacemos</h2>
      <p>
        En ULM, diseñamos identidades visuales únicas para marcas deportivas y
        proyectos con personalidad. Creamos piezas que comunican, venden y
        generan conexión con tu público objetivo.
      </p>
    </div>
  </div>
</section>
    </main>
  );
}

function App() {
  return (
   <div className="app-layout">
  <Navbar />

  <main className="main-content">
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/servicios" element={<Servicios />} />
      <Route path="/proyectos" element={<Proyectos />} />
      <Route path="/nosotros" element={<Nosotros />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="/servicios/:slug" element={<ServicioDetalle />} />
    </Routes>
  </main>

  <footer className="footer">
    <div className="container">
      <p>© 2025 ULM — Agencia de Diseño Deportivo</p>
    </div>
  </footer>
</div>
  );
}

export default App;
