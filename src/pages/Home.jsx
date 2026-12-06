// Home.jsx · Página Inicio (bloque B01).
// Por ahora es la maqueta: el carrusel, el reloj y la cuenta regresiva
// se activan en los siguientes PR.
// El botón "Ver toda la cartelera" usa useNavigate (React Router)
// para ir a la dirección /cartelera.

import { useNavigate } from "react-router-dom";
import "../styles/Home.css";
import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";

function Home() {
  // navegar("/cartelera") cambia de página, igual que hacer clic en el menú
  const navegar = useNavigate();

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
          {/* No se va a otro archivo: React Router cambia la dirección */}
          <Button id="botonVerTodo" texto="Ver toda la cartelera" alHacerClic={() => navegar("/cartelera")} />
        </div>
        <div id="peliculas">
          <Card imagen="/images/avengers-doomsday.jpg" titulo="Avengers Doomsday" genero="Acción · +14" />
          <Card imagen="/images/godzilla-minus-zero.jpg" titulo="Godzilla Minus Zero" genero="Animación · APT" />
          <Card imagen="/images/the-odyssey.jpg" titulo="The Odyssey" genero="Aventura · +14" />
          <Card imagen="/images/the-hunger-games.jpg" titulo="The Hunger Games" genero="Ciencia ficción · +14" />
        </div>
      </section>
    </>
  );
}

export default Home;
