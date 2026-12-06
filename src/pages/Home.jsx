// Home.jsx · Página Inicio (bloque B01).
// El carrusel ya funciona con useState.
// El reloj y la cuenta regresiva se activan en los siguientes PR.
// El botón "Ver toda la cartelera" usa useNavigate (React Router)
// para ir a la dirección /cartelera.

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";
import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";

// Imágenes del carrusel, en el orden en que se muestran.
// Están en public/images, por eso la ruta empieza con /images.
const imagenes = [
  "/images/carrusel-godzilla-minus-zero.jpg",
  "/images/carrusel-the-odyssey.jpg",
  "/images/carrusel-other-mommy.jpg",
  "/images/carrusel-the-rings-of-power.jpg",
];

function Home() {
  // navegar("/cartelera") cambia de página, igual que hacer clic en el menú
  const navegar = useNavigate();

  // ----- Carrusel -----
  // Posición de la imagen que se ve ahora. Los arreglos empiezan en 0.
  // En vanilla era una variable; aquí es un estado: al cambiarlo,
  // React vuelve a dibujar la imagen y los puntos solo.
  const [indice, setIndice] = useState(0);

  // Botón "Siguiente": avanza una posición
  function siguiente() {
    let nuevo = indice + 1;
    // Si se pasó de la última imagen, vuelve a la primera
    if (nuevo == imagenes.length) {
      nuevo = 0;
    }
    setIndice(nuevo);
  }

  // Botón "Anterior": retrocede una posición
  function anterior() {
    let nuevo = indice - 1;
    // Si retrocedió antes de la primera, salta a la última
    if (nuevo < 0) {
      nuevo = imagenes.length - 1;
    }
    setIndice(nuevo);
  }

  // Clase de cada punto: "activo" si es el de la imagen que se ve
  function clasePunto(posicion) {
    if (posicion == indice) {
      return "punto activo";
    }
    return "punto";
  }

  return (
    <>
      {/* 1. Carrusel de estrenos */}
      <section id="carrusel">
        <h2 className="titulo-seccion">Estrenos destacados</h2>
        <div id="visor">
          <button id="botonAnterior" className="boton" onClick={anterior}>‹ Anterior</button>
          {/* Ya no hace falta mostrarImagen(): el src se lee del estado */}
          <img id="imagenCarrusel" src={imagenes[indice]} alt="Estreno destacado" />
          <button id="botonSiguiente" className="boton" onClick={siguiente}>Siguiente ›</button>
        </div>
        {/* Un punto por cada imagen; el activo marca la que se ve */}
        <div id="puntos">
          <span className={clasePunto(0)}></span>
          <span className={clasePunto(1)}></span>
          <span className={clasePunto(2)}></span>
          <span className={clasePunto(3)}></span>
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
