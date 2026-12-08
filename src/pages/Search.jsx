// Search.jsx · Página Buscar películas (bloque B02).
// Por ahora es la maqueta: el buscador y la ficha todavía no consultan la API.
// Los 4 resultados son de ejemplo; en el PR de la API salen de OMDb.
import "../styles/Search.css";
import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";

function Search() {
  return (
    <>
      <h2 className="titulo-pagina">Buscar películas</h2>
      <p className="subtitulo-pagina">Consulta la información de cualquier película usando la API de OMDb.</p>

      {/* 1. Buscador */}
      <section id="buscador" className="panel">
        <h3 className="subtitulo-tarjeta">Busca cualquier película</h3>
        <div className="fila-buscar">
          <div className="campo-buscar">
            <label className="etiqueta-campo" htmlFor="buscarTitulo">Título de la película</label>
            <input id="buscarTitulo" className="campo" type="text" placeholder="Escribe un título" />
          </div>
          <Button id="botonBuscar" texto="Buscar" clase="principal" />
        </div>
        {/* Aquí irán los mensajes: «Buscando…», «No se encontraron resultados» o «No se pudo conectar» */}
        <p id="estadoBusqueda" className="contador-filtro">Escribe un título y presiona Buscar.</p>
      </section>

      {/* 2. Resultados: 4 por fila */}
      <section id="resultados">
        <h2 className="titulo-seccion">Resultados</h2>
        <div id="grillaResultados">
          {/* Lo que va entre <Card> y </Card> es el botón de la ficha */}
          <Card imagen="/images/the-odyssey.jpg" titulo="The Odyssey" genero="2026">
            <Button texto="Ver ficha" clase="pequeno" />
          </Card>
          <Card imagen="/images/avengers-doomsday.jpg" titulo="Avengers Doomsday" genero="2026">
            <Button texto="Ver ficha" clase="pequeno" />
          </Card>
          <Card imagen="/images/godzilla-minus-zero.jpg" titulo="Godzilla Minus Zero" genero="2026">
            <Button texto="Ver ficha" clase="pequeno" />
          </Card>
          <Card imagen="/images/the-hunger-games.jpg" titulo="The Hunger Games" genero="2012">
            <Button texto="Ver ficha" clase="pequeno" />
          </Card>
        </div>
      </section>

      {/* 3. Ficha de la película elegida */}
      <section id="ficha" className="panel">
        <h3 className="subtitulo-tarjeta">Ficha de la película</h3>
        <div className="ficha-contenido">
          <img className="ficha-poster" src="/images/the-odyssey.jpg" alt="The Odyssey" />
          <div className="ficha-datos">
            <p className="ficha-titulo">The Odyssey</p>
            <p className="dato"><b>Año</b><span>2026</span></p>
            <p className="dato"><b>Género</b><span>dato de la API</span></p>
            <p className="dato"><b>Director</b><span>dato de la API</span></p>
            <p className="dato"><b>Duración</b><span>dato de la API</span></p>
            <p className="dato"><b>Calificación</b><span>dato de la API</span></p>
            <p className="dato"><b>Sinopsis</b><span>Texto de la sinopsis que devuelve la API.</span></p>
            <Button id="botonAgregarLista" texto="Agregar a Mi lista" clase="principal" />
          </div>
        </div>
      </section>
    </>
  );
}

export default Search;
