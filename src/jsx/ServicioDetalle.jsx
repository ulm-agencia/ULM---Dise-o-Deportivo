import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import servicios from "../data/servicios";
import "../css/ServicioDetalle.css";

function ServicioDetalle() {
  const { slug } = useParams();
  const servicio = servicios.find((s) => s.slug === slug);

  if (!servicio) return <h2>Servicio no encontrado</h2>;

  const images = servicio.imagenes || [];
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="service-detail">
      {/* HERO */}
      <div className="service-hero">
        <img src={servicio.imagen} alt={servicio.nombre} />
        <div className="service-hero-overlay" />

        <div className="service-hero-content">
          <h1>{servicio.nombre}</h1>
          <p>{servicio.descripcion}</p>
          <Link to="/servicios" className="hero-back">
            ← Volver a servicios
          </Link>
        </div>
      </div>

      {/* SLIDER */}
      {images.length > 0 && (
<section className="service-detail-slider">
  <div
    className="slider-bg"
    style={{ backgroundImage: `url(${images[current]})` }}
  />

  {/* CAPA DE NAVEGACIÓN */}
  <div className="slider-nav-layer">
    <button className="slider-nav prev" onClick={prev}>‹</button>
    <button className="slider-nav next" onClick={next}>›</button>
  </div>

  {/* CONTENIDO */}
  <div className="slider-content container">
    <div className="slider-main">
      <img src={images[current]} alt="" />
    </div>

    <div className="slider-thumbs">
      {images.map((img, index) => (
        <button
          key={index}
          className={`slider-thumb ${index === current ? "active" : ""}`}
          onClick={() => setCurrent(index)}
        >
          <img src={img} alt="" />
        </button>
      ))}
    </div>
  </div>
</section>

      )}
    </section>
  );
}

export default ServicioDetalle;
