import "../css/App.css";
import "../css/Contacto.css";

function Contacto() {
  return (
    <section className="contact">
  <div className="container">
    <h2>Contactanos</h2>
    <p>¿Tenés un proyecto en mente? Escribinos y lo charlamos.</p>

    <form className="contact-form">
      <div className="form-group">
        <label htmlFor="name">Nombre</label>
        <input type="text" id="name" placeholder="Tu nombre" required />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input type="email" id="email" placeholder="tunombre@email.com" required />
      </div>

      <div className="form-group">
        <label htmlFor="message">Mensaje</label>
        <textarea
          id="message"
          rows="5"
          placeholder="Contanos sobre tu proyecto"
          required
        ></textarea>
      </div>

      <button type="submit" className="btn-submit">
        Enviar mensaje
      </button>
    </form>
  </div>
</section>
  );
}

export default Contacto;
