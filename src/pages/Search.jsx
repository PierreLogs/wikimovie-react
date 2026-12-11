// Search.jsx · Página Buscar películas (bloque B02).
// Aplicación avanzada: buscador de películas con la API de OMDb.
// 1. El usuario escribe un título y presiona Buscar (o Enter).
// 2. Pedimos a OMDb la lista de películas con fetch y la mostramos en tarjetas.
// 3. Con «Ver ficha» pedimos los datos completos de esa película.
// 4. Con «Agregar a Mi lista» la guardamos en la lista de la otra página.
import { useState, useEffect } from "react";
import "../styles/Search.css";
import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import { urlBusqueda, urlFicha } from "../data/api.js";
import { leerLista, guardarLista, yaEstaEnLista } from "../data/miLista.js";

// Máximo de resultados que mostramos (2 filas de 4)
const maximoResultados = 8;

// Si OMDb no tiene póster manda "N/A": en ese caso usamos una imagen nuestra
function poster(direccion) {
  if (direccion == "N/A") {
    return "/images/sin-poster.svg";
  }
  return direccion;
}

// Si el póster tiene dirección pero la imagen ya no existe, también usamos la nuestra
function ponerSinPoster(e) {
  if (e.target.src.indexOf("sin-poster.svg") == -1) {
    e.target.src = "/images/sin-poster.svg";
  }
}

// OMDb también manda "N/A" cuando le falta un dato (duración, calificación…)
function dato(valor) {
  if (valor == "N/A") {
    return "Sin dato";
  }
  return valor;
}

function Search() {
  const [titulo, setTitulo] = useState("");         // lo que escribe el usuario
  const [estado, setEstado] = useState("Escribe un título y presiona Buscar.");
  const [resultados, setResultados] = useState([]); // películas encontradas
  const [ficha, setFicha] = useState(null);         // película elegida (null = ninguna)
  const [aviso, setAviso] = useState("");           // mensaje del botón Agregar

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
    setFicha(null);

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
      // Si hay más de 8, avisamos que solo mostramos las primeras
      if (datos.totalResults > maximoResultados) {
        setEstado("Se encontraron " + datos.totalResults + " películas. Te mostramos las primeras " + maximoResultados + ".");
      } else {
        setEstado("Se encontraron " + datos.totalResults + " películas.");
      }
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

  // Pedir la ficha completa de una película por su código de IMDb
  async function verFicha(codigo) {
    setAviso("");
    try {
      const respuesta = await fetch(urlFicha(codigo));
      const datos = await respuesta.json();
      setFicha(datos);
    } catch {
      setEstado("No se pudo cargar la ficha. Revisa tu internet.");
    }
  }

  // Cuando cambia la ficha, bajamos la pantalla hasta ella
  useEffect(() => {
    if (ficha != null) {
      document.getElementById("ficha").scrollIntoView({ behavior: "smooth" });
    }
  }, [ficha]);

  // Guardar la película de la ficha en Mi lista (sin repetir)
  function agregarALista() {
    const lista = leerLista();
    if (yaEstaEnLista(lista, ficha.Title)) {
      setAviso("«" + ficha.Title + "» ya está en Mi lista.");
      return;
    }
    lista.push({ titulo: ficha.Title, vista: false });
    guardarLista(lista);
    setAviso("«" + ficha.Title + "» se agregó a Mi lista.");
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
                <Button texto="Ver ficha" clase="pequeno" alHacerClic={() => verFicha(pelicula.imdbID)} />
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      {/* 3. Ficha: solo se muestra cuando eligieron una película */}
      {ficha != null ? (
        <section id="ficha" className="panel">
          <h3 className="subtitulo-tarjeta">Ficha de la película</h3>
          <div className="ficha-contenido">
            <img className="ficha-poster" src={poster(ficha.Poster)} alt={ficha.Title} onError={ponerSinPoster} />
            <div className="ficha-datos">
              <p className="ficha-titulo">{ficha.Title}</p>
              <p className="dato"><b>Año</b><span>{dato(ficha.Year)}</span></p>
              <p className="dato"><b>Género</b><span>{dato(ficha.Genre)}</span></p>
              <p className="dato"><b>Director</b><span>{dato(ficha.Director)}</span></p>
              <p className="dato"><b>Duración</b><span>{dato(ficha.Runtime)}</span></p>
              <p className="dato"><b>Calificación</b><span>{ficha.imdbRating == "N/A" ? "Sin calificación" : ficha.imdbRating + " / 10 en IMDb"}</span></p>
              <p className="dato"><b>Sinopsis</b><span>{dato(ficha.Plot)}</span></p>
              <Button id="botonAgregarLista" texto="Agregar a Mi lista" clase="principal" alHacerClic={agregarALista} />
              <p className="aviso-lista">{aviso}</p>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

export default Search;
