import "../css/App.css";
import { Routes, Route, Link } from "react-router-dom";

import Servicios from "./Servicios.jsx";
import Proyectos from "./Proyectos.jsx";
import Nosotros from "./Nosotros.jsx";
import Contacto from "./Contacto.jsx";
import ServicioDetalle from "./ServicioDetalle";
import Navbar from "./Navbar";

import { useState, useEffect, useRef } from "react";


const slides = [
  "https://i.pinimg.com/1200x/19/ff/de/19ffde205dd0cb0b7fe21817262b82fd.jpg",
  "https://i.pinimg.com/1200x/f0/9a/bf/f09abf7b5698cb7c0a5ebe8b140dbf1e.jpg",
  "https://i.pinimg.com/736x/6c/c0/c7/6cc0c71c3145ad8aaf50dd19d3c43d3d.jpg",
  "https://i.pinimg.com/1200x/4d/04/27/4d0427bbecec45d8e70f7cf980eef905.jpg"
];
const logos = [
    "/logos/3.png",
    "/logos/4.png",
    "/logos/5.png",
    "/logos/6.png"
];
const businessModels = [
    {
      id: 1,
      title: "Servicio mensual",
      text: "Planes mensuales que acompañan de forma continua la comunicación visual de clubes y proyectos deportivos, aportando previsibilidad, coherencia y crecimiento sostenido."
    },
    {
      id: 2,
      title: "Packs cerrados",
      text: "Soluciones claras para necesidades concretas como torneos, temporadas o eventos, con alcances y precios definidos que ordenan el trabajo y facilitan la toma de decisiones."
    },
    {
      id: 3,
      title: "Servicio por demanda",
      text: "Diseños puntuales sin compromisos a largo plazo, ideales para resolver necesidades específicas y permitir flexibilidad según objetivos y presupuestos."
    }
];
const projects = [
  {
    id: 1,
    club: "Belgrano de Córdoba",
    cover: "/escudos/belgrano.jpg",
    images: [
      "https://i.pinimg.com/1200x/c8/ec/1e/c8ec1ed995ce6ffc5cc55097d4a8e194.jpg",
      "/servicios/identidad/2.jpg",
      "/servicios/identidad/3.jpg",
      "/servicios/identidad/4.jpg",
    ]
  },
    {
    id: 2,
    club: "Newell's Old Boys",
    cover: "/escudos/newells.jpg",
    images: [
      "https://i.pinimg.com/1200x/15/66/3c/15663c39d9334cc3acac8c4c0611eb1c.jpg",
      "/servicios/identidad/3.jpg",
      "/servicios/identidad/2.jpg",
      "/servicios/identidad/1.jpg",
    ]
  },
    {
    id: 3,
    club: "Racing Club",
    cover: "/escudos/racing.jpg",
    images: [
      "https://i.pinimg.com/1200x/ca/94/52/ca9452da1a1a5796098b9e86433c14bd.jpg",
      "/servicios/identidad/2.jpg",
      "/servicios/identidad/3.jpg",
      "/servicios/identidad/4.jpg",
    ]
  }
];


function Home() {
  const [currentLogo, setCurrentLogo] = useState(0);
  const [activeModel, setActiveModel] = useState(null);


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLogo(prev => (prev + 1) % logos.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
  const items = document.querySelectorAll(".project-item");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");
        }
      });
    },
    {
      threshold: 0.4,
    }
  );

  items.forEach((item) => observer.observe(item));

  return () => observer.disconnect();
}, []);


  return (
    <main>
      {/* HERO */}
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
          <h1>IDENTIDAD QUE JUEGA</h1>
          <p>Juntos construimos una identidad dentro y fuera de la cancha.</p>
          <Link to="/servicios">
            <button className="btn">Ver Servicios</button>
          </Link>
        </div>
      </section>

      {/* AGENCY */}
      <section className="agency-section">
        <div className="container agency-content">
          <div className="logo-carousel">
            {logos.map((logo, index) => (
              <img
                key={index}
                src={logo}
                alt="Logo ULM"
                className={`logo-item ${
                  index === currentLogo ? "active" : ""
                }`}
              />
            ))}
          </div>

          <div className="agency-text">
            <h2>Qué hacemos</h2>
            <p>
              En ULM, diseñamos identidades visuales únicas para marcas deportivas
              y proyectos con personalidad. Creamos piezas que comunican, venden
              y generan conexión con tu público objetivo.
            </p>
          </div>
        </div>
      </section>

            {/* MODELOS DE NEGOCIO */}
      <section className="business-models">
        <div className="container">
          <h2 className="section-title">Nuestros modelos de trabajo</h2>

          <div className="models-grid">
            {businessModels.map(model => (
              <div
                key={model.id}
                className={`model-card ${
                  activeModel === model.id ? "active" : ""
                }`}
                onClick={() =>
                  setActiveModel(
                    activeModel === model.id ? null : model.id
                  )
                }
              >
                <h3>{model.title}</h3>

                <div className="model-content">
                  <p>{model.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROYECTOS */}
<section className="projects-section">
  <h2 className="section-title">Proyectos Realizados</h2>

  {projects.map(project => (
    <ProjectBlock key={project.id} project={project} />
  ))}
</section>

    </main>
  );
}

function ProjectBlock({ project }) {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const prev = () =>
    setCurrent(
      (current - 1 + project.images.length) % project.images.length
    );

  const next = () =>
    setCurrent((current + 1) % project.images.length);

  return (
    <div
      ref={ref}
      className={`project-block ${visible ? "show" : ""}`}
    >
      {/* PORTADA */}
      <div className="project-cover">
        <img src={project.cover} alt={project.club} />
        <h3>{project.club}</h3>
      </div>

      {/* CARRUSEL */}
      <div className="project-carousel">
        <button className="carousel-btn prev" onClick={prev}>
          ‹
        </button>

        <div className="carousel-track">
          {project.images.map((img, index) => {
            let position = "next";
            if (index === current) position = "active";
            if (
              index ===
              (current - 1 + project.images.length) %
                project.images.length
            )
              position = "prev";

            return (
              <div
                key={index}
                className={`carousel-slide ${position}`}
              >
                <img src={img} alt="" />
              </div>
            );
          })}
        </div>

        <button className="carousel-btn next" onClick={next}>
          ›
        </button>
      </div>
    </div>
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
