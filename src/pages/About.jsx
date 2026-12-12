import avatar1 from "../assets/images/avatar/Avatar 1.png";
import avatar2 from "../assets/images/avatar/Avatar 2.png";
import avatar3 from "../assets/images/avatar/Avatar 3.png";
import "../styles/About.css";

function About() {
    return (
        <>
            <h2 className="titulo-pagina">Acerca de</h2>
            <p className="subtitulo-pagina">
                Conoce el proyecto, el equipo y las fuentes de WikiMovie.
            </p>

            <div className="container__grid">
                <section className="proyecto">
                    <h3>¿Qué es WikiMovie?</h3>

                    <article className="proyecto__content">
                        <div className="proyecto__descripcion">
                            <p>
                                <strong>Descripción:</strong> Plataforma web
                                colaborativa dedicada al cine y al entretenimiento.
                            </p>

                            <p>
                                <strong>Objetivo:</strong> Reunir en un solo sitio
                                información y herramientas relacionadas con películas
                                y servicios de cine.
                            </p>

                            <p>
                                <strong>Público:</strong> Personas interesadas en
                                consultar películas, explorar la cartelera y conocer
                                opciones de entretenimiento cinematográfico.
                            </p>
                        </div>
                    </article>
                </section>


                <section className="funcionalidades">
                    <h3>¿Qué puedes hacer?</h3>

                    <article className="funcionalidades__content">
                        <div className="content__box">
                            <h4>Inicio</h4>
                            <p>Destacado, reloj y cartelera de hoy</p>
                        </div>

                        <div className="content__box">
                            <h4>Mi lista</h4>
                            <p>Agregar, marcar y eliminar</p>
                        </div>

                        <div className="content__box">
                            <h4>Cartelera</h4>
                            <p>Filtro y grilla de películas</p>
                        </div>

                        <div className="content__box">
                            <h4>Entradas y confitería</h4>
                            <p>Compra con total calculado</p>
                        </div>

                        <div className="content__box">
                            <h4>Buscador</h4>
                            <p>Buscador y ficha de película</p>
                        </div>

                        <div className="content__box">
                            <h4>Contacto</h4>
                            <p>Formulario y datos del cine</p>
                        </div>
                    </article>
                </section>


                <section className="equipo">
                    <h3>Nuestro equipo</h3>

                    <article className="equipo__cards">
                        <div className="equipo__card">
                            <img src={avatar1} alt="Integrante del equipo 1" />
                            <h4>[NOMBRE Y APELLIDO]</h4>
                            <p>[ROL]</p>
                        </div>

                        <div className="equipo__card">
                            <img src={avatar2} alt="Integrante del equipo 2" />
                            <h4>[NOMBRE Y APELLIDO]</h4>
                            <p>[ROL]</p>
                        </div>

                        <div className="equipo__card">
                            <img src={avatar3} alt="Integrante del equipo 3" />
                            <h4>[NOMBRE Y APELLIDO]</h4>
                            <p>[ROL]</p>
                        </div>
                    </article>
                </section>


                <section className="datos">
                    <h3>Datos del proyecto</h3>

                    <p><strong>Curso: </strong>Desarrollo de Entornos Web</p>
                    <p><strong>Institución: </strong>IES CIBERTEC</p>
                    <p><strong>Año: </strong>2026</p>
                    <p><strong>Docente: </strong>JORGE LUIS VILLAVICENCIO DIAZ</p>
                    <p><strong>Versión: </strong>1.0</p>
                </section>


                <section className="tecnologias">
                    <h3>Tecnologías utilizadas</h3>

                    <ul className="tecnologias__list">
                        <li className="tecnologias__box">HTML 5</li>
                        <li className="tecnologias__box">CSS 3</li>
                        <li className="tecnologias__box">JavaScript</li>
                        <li className="tecnologias__box">Git</li>
                        <li className="tecnologias__box">GitHub</li>
                    </ul>
                </section>


                <section className="creditos">
                    <h3>Créditos y fuentes</h3>

                    <p>
                        <strong>Datos de película: </strong>
                        <a
                            href="https://www.omdbapi.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            OMDbapi
                        </a>
                    </p>

                    <p><strong>Imágenes: </strong>[LICENCIA U ORIGEN]</p>
                    <p><strong>Íconos y tipografía: </strong>[FUENTE]</p>
                </section>


                <section className="sugerencias">
                    <h3>¿Dudas o sugerencias?</h3>
                    <p>Escríbenos desde la página de contacto</p>
                    <a href="/contacto">Ir a contacto</a>
                </section>

            </div>
        </>
    );
}

export default About;
