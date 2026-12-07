// CinemaListing.jsx · Página Cartelera (bloque B01).
// La calculadora de edad ya funciona con useState.
// Los filtros se activan en el siguiente PR; por ahora las 6 tarjetas son fijas.
import { useState } from "react";
import "../styles/CinemaListing.css";
import peliculas from "../data/peliculas.js";
import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";

// ===== Calculadora de edad =====
// Estas dos funciones se copian tal cual de vanilla: solo calculan.

// Calcula la edad a partir del texto del campo fecha ("AAAA-MM-DD").
function calcularEdad(textoFecha) {
  // Separamos el texto en año, mes y día
  let partes = textoFecha.split("-");
  let anioNac = Number(partes[0]);
  let mesNac = Number(partes[1]);
  let diaNac = Number(partes[2]);

  let hoy = new Date();
  let anioHoy = hoy.getFullYear();
  let mesHoy = hoy.getMonth() + 1; // getMonth() cuenta desde 0: enero es 0
  let diaHoy = hoy.getDate();

  let edad = anioHoy - anioNac;

  // Si este año todavía no llega su cumpleaños, tiene un año menos
  if (mesHoy < mesNac || (mesHoy == mesNac && diaHoy < diaNac)) {
    edad = edad - 1;
  }
  return edad;
}

// Devuelve la edad mínima que pide cada clasificación
function edadMinima(clasificacion) {
  if (clasificacion == "+18") {
    return 18;
  } else if (clasificacion == "+14") {
    return 14;
  } else {
    return 0; // APT: apta para todo público
  }
}

function CinemaListing() {
  // Lo que escribe y elige el usuario se guarda en estados.
  // En vanilla se leía con getElementById al presionar el botón.
  const [fecha, setFecha] = useState("");
  const [posicion, setPosicion] = useState(0); // película elegida (0 es la primera)
  const [resultado, setResultado] = useState(
    "Ingresa tu fecha de nacimiento, elige una película y presiona Calcular edad."
  );

  // Botón "Calcular edad": revisa los datos y escribe el resultado
  function mostrarEdad() {
    // Validación: la fecha es obligatoria
    if (fecha == "") {
      setResultado("Primero ingresa tu fecha de nacimiento.");
      return;
    }

    let edad = calcularEdad(fecha);

    // Validación: una fecha futura da edad negativa
    if (edad < 0) {
      setResultado("La fecha de nacimiento no puede ser futura.");
      return;
    }

    let pelicula = peliculas[posicion];

    if (edad >= edadMinima(pelicula.clasificacion)) {
      setResultado("Tienes " + edad + " años: sí puedes ver " + pelicula.titulo + " (" + pelicula.clasificacion + ").");
    } else {
      setResultado("Tienes " + edad + " años: no puedes ver " + pelicula.titulo + " (" + pelicula.clasificacion + ").");
    }
  }

  return (
    <>
      <h2 className="titulo-pagina">Cartelera</h2>
      <p className="subtitulo-pagina">Películas en exhibición, con filtros y control de edad por clasificación.</p>

      {/* 1. Filtros: un campo de texto y tres listas */}
      <section id="filtrosCartelera" className="panel">
        <h3 className="subtitulo-tarjeta">Filtrar la cartelera</h3>
        <div className="filtros">
          <div className="campo-filtro">
            {/* En JSX "for" se escribe htmlFor */}
            <label htmlFor="filtroTitulo">Título</label>
            <input id="filtroTitulo" className="campo" type="text" placeholder="Buscar por título" />
          </div>
          <div className="campo-filtro">
            <label htmlFor="filtroGenero">Género</label>
            <select id="filtroGenero" className="campo">
              <option>Todos</option>
              <option>Acción</option>
              <option>Animación</option>
              <option>Aventura</option>
              <option>Ciencia ficción</option>
              <option>Comedia</option>
              <option>Drama</option>
              <option>Fantasía</option>
              <option>Terror</option>
            </select>
          </div>
          <div className="campo-filtro">
            <label htmlFor="filtroClasificacion">Clasificación</label>
            <select id="filtroClasificacion" className="campo">
              <option>Todas</option>
              <option>APT</option>
              <option>+14</option>
              <option>+18</option>
            </select>
          </div>
          <div className="campo-filtro">
            <label htmlFor="filtroFormato">Formato</label>
            <select id="filtroFormato" className="campo">
              <option>Todos</option>
              <option>2D</option>
              <option>3D</option>
            </select>
          </div>
        </div>
        <p id="contador" className="contador-filtro">Mostrando 6 de 10 películas</p>
      </section>

      {/* 2. Grilla de películas (izquierda) y calculadora de edad (derecha) */}
      <div id="cartelera-layout">
        <section id="area-peliculas">
          <div id="peliculas">
            {/* Lo que va entre <Card> y </Card> son los horarios */}
            <Card imagen="/images/avengers-doomsday.jpg" titulo="Avengers Doomsday" genero="Acción · +14 · 2D">
              <div className="horarios">
                <Button texto="15:30" clase="pequeno" />
                <Button texto="18:00" clase="pequeno" />
                <Button texto="20:45" clase="pequeno" />
              </div>
            </Card>
            <Card imagen="/images/godzilla-minus-zero.jpg" titulo="Godzilla Minus Zero" genero="Animación · APT · 3D">
              <div className="horarios">
                <Button texto="15:30" clase="pequeno" />
                <Button texto="18:00" clase="pequeno" />
                <Button texto="20:45" clase="pequeno" />
              </div>
            </Card>
            <Card imagen="/images/the-odyssey.jpg" titulo="The Odyssey" genero="Aventura · +14 · 2D">
              <div className="horarios">
                <Button texto="15:30" clase="pequeno" />
                <Button texto="18:00" clase="pequeno" />
                <Button texto="20:45" clase="pequeno" />
              </div>
            </Card>
            <Card imagen="/images/the-hunger-games.jpg" titulo="The Hunger Games" genero="Ciencia ficción · +14 · 3D">
              <div className="horarios">
                <Button texto="15:30" clase="pequeno" />
                <Button texto="18:00" clase="pequeno" />
                <Button texto="20:45" clase="pequeno" />
              </div>
            </Card>
            <Card imagen="/images/spider-man.jpg" titulo="Spider-Man" genero="Acción · +14 · 2D">
              <div className="horarios">
                <Button texto="15:30" clase="pequeno" />
                <Button texto="18:00" clase="pequeno" />
                <Button texto="20:45" clase="pequeno" />
              </div>
            </Card>
            <Card imagen="/images/resident-evil.jpg" titulo="Resident Evil" genero="Terror · +18 · 3D">
              <div className="horarios">
                <Button texto="15:30" clase="pequeno" />
                <Button texto="18:00" clase="pequeno" />
                <Button texto="20:45" clase="pequeno" />
              </div>
            </Card>
          </div>
        </section>

        {/* Calculadora de edad */}
        <aside id="panel-edad" className="panel">
          <h3 className="subtitulo-tarjeta">¿Puedes entrar?</h3>

          <label className="etiqueta-campo" htmlFor="fechaNac">Fecha de nacimiento</label>
          {/* onChange se ejecuta cada vez que cambia el campo:
              e.target.value es lo que tiene escrito y lo guardamos en el estado */}
          <input id="fechaNac" className="campo" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />

          <label className="etiqueta-campo" htmlFor="peliculaEdad">Película</label>
          {/* La lista se arma desde el arreglo con map: una opción por película.
              El value de cada opción es su posición en el arreglo. */}
          <select id="peliculaEdad" className="campo" value={posicion} onChange={(e) => setPosicion(Number(e.target.value))}>
            {peliculas.map((pelicula, i) => (
              <option key={i} value={i}>
                {pelicula.titulo} ({pelicula.clasificacion})
              </option>
            ))}
          </select>

          <Button id="botonCalcular" texto="Calcular edad" clase="principal" alHacerClic={mostrarEdad} />

          {/* El texto sale del estado: al cambiarlo con setResultado, React lo vuelve a dibujar */}
          <p id="resultadoEdad" className="resultado-edad">
            {resultado}
          </p>
        </aside>
      </div>
    </>
  );
}

export default CinemaListing;
