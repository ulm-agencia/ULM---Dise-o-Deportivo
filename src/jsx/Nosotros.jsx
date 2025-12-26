import { useState, useEffect } from "react";
import "../css/Nosotros.css";

const logos = [
  "/logos/3.png",
  "/logos/4.png",
  "/logos/5.png",
  "/logos/6.png"
];

function Nosotros() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % logos.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="about">

      {/* HERO + LOGOS */}
      <section className="about-intro">

        {/* TEXTO */}
        <div className="about-text">
          <span className="about-eyebrow">Sobre nosotros</span>
          <h1>
            Diseño con criterio.<br />
            Identidad con propósito.
          </h1>
          <p>
            Somos ULM, una agencia creativa especializada en marcas deportivas.
            Trabajamos el diseño como una herramienta estratégica,
            construyendo sistemas visuales claros, coherentes y funcionales.
          </p>
        </div>

        {/* LOGOS */}
        <div className="about-logos">
          <div className="logo-carousel">
            {logos.map((logo, i) => (
              <img
                key={i}
                src={logo}
                alt="ULM logo"
                className={`logo-item ${i === index ? "active" : ""}`}
              />
            ))}
          </div>
          {/* <p className="logo-caption">
            Sistema visual adaptable
          </p> */}
        </div>

      </section>

      {/* DIVIDER */}
      <div className="about-divider" />

      {/* MANIFIESTO */}
      <section className="about-manifest">
        <p className="manifest-highlight">
          El diseño no es solo estética.
        </p>

        <p>
          Es comunicación, orden y decisión.
          En ULM diseñamos entendiendo el contexto,
          el público y los objetivos reales de cada proyecto.
        </p>

        <p>
          Creamos marcas con identidad,
          pensadas para crecer y sostenerse en el tiempo.
        </p>
      </section>

      {/* VALORES */}
      <section className="about-values">
        <div className="value-card">
          <span className="value-number">01</span>
          <h3>Identidad</h3>
          <p>Coherencia y personalidad visual.</p>
        </div>

        <div className="value-card">
          <span className="value-number">02</span>
          <h3>Estrategia</h3>
          <p>Diseño con un porqué.</p>
        </div>

        <div className="value-card">
          <span className="value-number">03</span>
          <h3>Movimiento</h3>
          <p>Sistemas que evolucionan.</p>
        </div>
      </section>

      {/* CIERRE */}
      <footer className="about-closing">
        <p>
          No diseñamos para decorar.<br />
          Diseñamos para comunicar mejor.
        </p>
      </footer>

    </section>
  );
}

export default Nosotros;
