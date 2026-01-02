import { Link } from "react-router-dom";
import servicios from "../data/servicios";
import "../css/Servicios.css";

function Servicios() {
  return (
    <section className="services-page">
      {/* HERO */}
      <div className="services-hero">
        <div className="container">
          <h1>Nuestros Servicios</h1>
          <p>
            Diseñamos identidades, piezas y experiencias visuales pensadas para
            marcas deportivas y proyectos con personalidad.
          </p>
        </div>
      </div>

      {/* GRID */}
      <div className="container">
        <div className="services-grid">
          {servicios.map((servicio) => (
            <Link
              key={servicio.id}
              to={`/servicios/${servicio.slug}`}
              className="service-card"
            >
              <img
                src={servicio.imagen}
                alt={servicio.nombre}
                className="service-bg"
              />

              <div className="service-overlay">
                <h3>{servicio.nombre}</h3>
                <span>Ver servicio →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Servicios;
