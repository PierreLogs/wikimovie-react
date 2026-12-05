// Home.jsx · Página Inicio (bloque B01).
// Por ahora es la maqueta: el carrusel, el reloj y la cuenta regresiva
// se activan en los siguientes PR.
// Recibe de App.jsx (props):
//   cambiarPagina → función para ir a otra página (botón "Ver toda la cartelera")

import "../styles/Home.css";

function Home({ cambiarPagina }) {
  return (
    <>
      {/* 1. Carrusel de estrenos */}
      <section id="carrusel">
        <h2 className="titulo-seccion">Estrenos destacados</h2>
        <div id="visor">
          <button id="botonAnterior" className="boton">‹ Anterior</button>
          <img id="imagenCarrusel" src="/images/carrusel-godzilla-minus-zero.jpg" alt="Estreno destacado" />
          <button id="botonSiguiente" className="boton">Siguiente ›</button>
        </div>
        {/* Un punto por cada imagen; el activo marca la que se ve */}
        <div id="puntos">
          <span className="punto activo"></span>
          <span className="punto"></span>
          <span className="punto"></span>
          <span className="punto"></span>
        </div>
      </section>

      {/* 2. Reloj y cuenta regresiva, lado a lado */}
      <section id="zonaTarjetas">
        {/* Reloj digital */}
        <div id="tarjetaReloj" className="tarjeta">
          <h3 className="subtitulo-tarjeta">Hora actual</h3>
          <p id="hora" className="hora">19:45:10</p>
          <p className="nota">Se actualiza cada segundo, para saber qué función alcanzas.</p>
        </div>

        {/* Cuenta regresiva */}
        <div id="tarjetaCuenta" className="tarjeta">
          <h3 className="subtitulo-tarjeta">Próximo estreno</h3>
          <p id="lineaEstreno" className="linea-estreno">Película por estrenar · 25 de diciembre de 2026</p>
          <div className="contador">
            <div className="caja-tiempo">
              <div id="dias" className="numero">00</div>
              <p className="etiqueta">Días</p>
            </div>
            <div className="caja-tiempo">
              <div id="horas" className="numero">00</div>
              <p className="etiqueta">Horas</p>
            </div>
            <div className="caja-tiempo">
              <div id="minutos" className="numero">00</div>
              <p className="etiqueta">Minutos</p>
            </div>
            <div className="caja-tiempo">
              <div id="segundos" className="numero">00</div>
              <p className="etiqueta">Segundos</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. En cartelera hoy: 4 películas */}
      <section id="carteleraHoy">
        <div className="barra">
          <h2 className="titulo-seccion">En cartelera hoy</h2>
          {/* En React no se va a otro archivo: se cambia el estado de App */}
          <button id="botonVerTodo" className="boton" onClick={() => cambiarPagina("cartelera")}>
            Ver toda la cartelera
          </button>
        </div>
        <div id="peliculas">
          <div className="tarjeta-pelicula">
            <img className="poster" src="/images/avengers-doomsday.jpg" alt="Avengers Doomsday" />
            <p className="titulo-pelicula">Avengers Doomsday</p>
            <p className="genero-pelicula">Acción · +14</p>
          </div>
          <div className="tarjeta-pelicula">
            <img className="poster" src="/images/godzilla-minus-zero.jpg" alt="Godzilla Minus Zero" />
            <p className="titulo-pelicula">Godzilla Minus Zero</p>
            <p className="genero-pelicula">Animación · APT</p>
          </div>
          <div className="tarjeta-pelicula">
            <img className="poster" src="/images/the-odyssey.jpg" alt="The Odyssey" />
            <p className="titulo-pelicula">The Odyssey</p>
            <p className="genero-pelicula">Aventura · +14</p>
          </div>
          <div className="tarjeta-pelicula">
            <img className="poster" src="/images/the-hunger-games.jpg" alt="The Hunger Games" />
            <p className="titulo-pelicula">The Hunger Games</p>
            <p className="genero-pelicula">Ciencia ficción · +14</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
