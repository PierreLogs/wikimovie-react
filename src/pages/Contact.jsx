import fotoLocal from "../assets/images/foto_local.png";
import "../styles/Contact.css";
import Swal from "sweetalert2";
import sedes from "../data/sedes.js";
import {useState} from "react";

function Contact() {
    const [sedeSeleccionada, setSedeSeleccionada] = useState(sedes[0]);

    function handleSubmit(event) {
        event.preventDefault();

        const formulario = event.currentTarget;

        Swal.fire({
            title: "¡Mensaje enviado!",
            text: "Gracias por comunicarte con WikiMovie.",
            icon: "success",
            confirmButtonText: "Aceptar"
        }).then((resultado) => {
            if (resultado.isConfirmed) {
                formulario.reset();
            }
        });
    }

  return (
    <>
        <h2 className="titulo-pagina">Contacto</h2>
        <p className="subtitulo-pagina">
            Escríbenos y encuentra los datos del cine.
        </p>

        <div className="content">
            <section className="escribenos">
                <h3>Escríbenos</h3>

                <form
                    className="escribenos__formulario"
                    onSubmit={handleSubmit}
                >
                    <label htmlFor="nombre" className="nombre">
                        Nombre completo
                    </label>
                    <input
                        type="text"
                        id="nombre"
                        name="nombre"
                        placeholder="Ingresa tu nombre"
                        autoComplete="name"
                        required
                    />

                    <label htmlFor="correo" className="correo">
                        Correo
                    </label>
                    <input
                        type="email"
                        id="correo"
                        name="correo"
                        placeholder="nombre@correo.com"
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="telefono" className="telefono">
                        Teléfono
                    </label>
                    <input
                        type="tel"
                        id="telefono"
                        name="telefono"
                        placeholder="987654321"
                        autoComplete="tel"
                    />

                    <label htmlFor="motivo" className="motivo">
                        Motivo
                    </label>
                    <select name="motivo" id="motivo" required defaultValue="">
                        <option value="" disabled>
                            Selecciona un motivo
                        </option>
                        <option value="consulta">Consulta</option>
                        <option value="soporte">Soporte</option>
                        <option value="sugerencias">Sugerencias</option>
                    </select>

                    <label htmlFor="mensaje" className="mensaje">
                        Mensaje
                    </label>
                    <textarea
                        name="mensaje"
                        id="mensaje"
                        rows="10"
                        placeholder="Escribe tu mensaje"
                        required
                    />

                    <button type="submit" className="enviar">
                        Enviar mensaje
                    </button>
                </form>
            </section>


            <section className="datos-cine">
                <h3>Nuestras sedes</h3>

                <div className="sedes__lista">
                    {sedes.map((sede) => (
                        <button
                            key={sede.id}
                            type="button"
                            onClick={() => setSedeSeleccionada(sede)}
                            className={
                                sedeSeleccionada.id === sede.id
                                    ? "sede sede--activa"
                                    : "sede"
                            }
                        >
                            {sede.nombre}
                        </button>
                    ))}
                </div>

                <p>
                    <strong>Dirección: </strong>
                    {sedeSeleccionada.direccion}
                </p>

                <iframe
                    title={`Ubicación de ${sedeSeleccionada.nombre}`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(sedeSeleccionada.direccion)}&output=embed`}
                    width="100%"
                    height="300"
                    style={{ border: 0, borderRadius: "8px" }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                    href={sedeSeleccionada.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sede__enlace"
                >
                    Ver ubicación en Google Maps
                </a>
            </section>

        </div>

    </>
  );
}

export default Contact;
