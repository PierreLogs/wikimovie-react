// Search.jsx · Página Buscar películas (bloque B02).
// Aplicación avanzada: buscador de películas con la API de OMDb.
// 1. El usuario escribe un título y presiona Buscar (o Enter).
// 2. Pedimos a OMDb la lista de películas con fetch y la mostramos en tarjetas.
// 3. «Ver ficha» y «Agregar a Mi lista» se conectan en los siguientes PR.
import { useState } from "react";
import "../styles/Search.css";
import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import { urlBusqueda } from "../data/api.js";

// Máximo de resultados que mostramos (2 filas de 4)
const maximoResultados = 8;

// Si OMDb no tiene póster manda "N/A": en ese caso usamos una imagen nuestra
function poster(direccion) {
  if (direccion == "N/A") {
    return "/images/sin-poster.svg";
  }
  return direccion;
}

function Search() {
  const [titulo, setTitulo] = useState("");         // lo que escribe el usuario
  const [estado, setEstado] = useState("Escribe un título y presiona Buscar.");
  const [resultados, setResultados] = useState([]); // películas encontradas

  // Buscar películas en OMDb.
  // async/await: esperamos la respuesta de internet sin congelar la página.
  async function buscar() {
    const texto = titulo.trim();
    if (texto == "") {
      setEstado("Escribe un título para buscar.");
      return;
    }

    setEstado("Buscando…");
    setResultados([]);

    // try/catch: si no hay internet, fetch falla y caemos en catch
    try {
      const respuesta = await fetch(urlBusqueda(texto));
      const datos = await respuesta.json(); // el texto JSON pasa a objeto

      // OMDb responde Response: "False" cuando no encuentra nada
      if (datos.Response == "False") {
        setEstado("No se encontraron resultados para «" + texto + "».");
        return;
      }

      setResultados(datos.Search.slice(0, maximoResultados));
      setEstado("Se encontraron " + datos.totalResults + " películas. Te mostramos las primeras.");
    } catch {
      setEstado("No se pudo conectar con OMDb. Revisa tu internet.");
    }
  }

  // Buscar también al presionar Enter dentro del campo
  function teclaEnCampo(e) {
    if (e.key == "Enter") {
      buscar();
    }
  }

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
            <input
              id="buscarTitulo"
              className="campo"
              type="text"
              placeholder="Escribe un título"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              onKeyDown={teclaEnCampo}
            />
          </div>
          <Button id="botonBuscar" texto="Buscar" clase="principal" alHacerClic={buscar} />
        </div>
        <p id="estadoBusqueda" className="contador-filtro">{estado}</p>
      </section>

      {/* 2. Resultados: solo se muestran si hay alguno */}
      {resultados.length > 0 ? (
        <section id="resultados">
          <h2 className="titulo-seccion">Resultados</h2>
          <div id="grillaResultados">
            {resultados.map((pelicula) => (
              <Card
                key={pelicula.imdbID}
                imagen={poster(pelicula.Poster)}
                titulo={pelicula.Title}
                genero={pelicula.Year}
              >
                <Button texto="Ver ficha" clase="pequeno" />
              </Card>
            ))}
          </div>
        </section>
      ) : null}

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
