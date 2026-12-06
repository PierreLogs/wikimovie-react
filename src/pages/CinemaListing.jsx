// CinemaListing.jsx · Página Cartelera (bloque B01).
// Por ahora es la maqueta: los filtros y la calculadora todavía no responden.
// Las 6 tarjetas son fijas; en el PR de filtros se arman desde src/data/peliculas.js.
import "../styles/CinemaListing.css";
import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";

function CinemaListing() {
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
          <input id="fechaNac" className="campo" type="date" />

          <label className="etiqueta-campo" htmlFor="peliculaEdad">Película</label>
          <select id="peliculaEdad" className="campo">
            <option>Avengers Doomsday (+14)</option>
            <option>Godzilla Minus Zero (APT)</option>
            <option>The Odyssey (+14)</option>
            <option>The Hunger Games (+14)</option>
            <option>Spider-Man (+14)</option>
            <option>Resident Evil (+18)</option>
            <option>The Rings of Power (+14)</option>
            <option>Mobland (+18)</option>
            <option>Model Citizen (APT)</option>
            <option>Never Surrender (+18)</option>
          </select>

          <Button id="botonCalcular" texto="Calcular edad" clase="principal" />

          {/* Aquí irá el resultado cuando se active la calculadora */}
          <p id="resultadoEdad" className="resultado-edad">
            Ingresa tu fecha de nacimiento, elige una película y presiona Calcular edad.
          </p>
        </aside>
      </div>
    </>
  );
}

export default CinemaListing;
