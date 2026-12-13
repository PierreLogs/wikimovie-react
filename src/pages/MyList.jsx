// MyList.jsx · Página Mi lista (bloque B02).
// Aplicación intermedia: lista de tareas de películas por ver.
// Se puede agregar, marcar como vista, eliminar, y se guarda en localStorage.
import { useState } from "react";
import "../styles/MyList.css";
import Button from "../components/Button.jsx";
import { leerLista, guardarLista, yaEstaEnLista } from "../data/miLista.js";

function MyList() {
  // La lista empieza con lo que había guardado en el navegador.
  // La función flecha hace que leerLista() se ejecute solo la primera vez.
  const [peliculas, setPeliculas] = useState(() => leerLista());
  const [nueva, setNueva] = useState(""); // lo que escribe el usuario
  const [aviso, setAviso] = useState(""); // mensaje cuando algo no se puede

  // Cambia la lista en pantalla y la guarda en el navegador a la vez
  function actualizar(lista) {
    setPeliculas(lista);
    guardarLista(lista);
  }

  // Agregar: sin vacíos y sin repetidos
  function agregar() {
    const titulo = nueva.trim();
    if (titulo == "") {
      setAviso("Escribe el título de una película.");
      return;
    }
    if (yaEstaEnLista(peliculas, titulo)) {
      setAviso("«" + titulo + "» ya está en tu lista.");
      return;
    }
    // [...peliculas, nuevo] arma un arreglo nuevo con todo lo anterior más la nueva
    actualizar([...peliculas, { titulo: titulo, vista: false }]);
    setNueva("");
    setAviso("");
  }

  // Agregar también al presionar Enter
  function teclaEnCampo(e) {
    if (e.key == "Enter") {
      agregar();
    }
  }

  // Marcar o desmarcar como vista: cambiamos solo la película de esa posición
  function marcar(posicion) {
    const lista = peliculas.map((pelicula, i) => {
      if (i == posicion) {
        return { titulo: pelicula.titulo, vista: !pelicula.vista };
      }
      return pelicula;
    });
    actualizar(lista);
  }

  // Eliminar: nos quedamos con todas menos la de esa posición
  function eliminar(posicion) {
    actualizar(peliculas.filter((pelicula, i) => i != posicion));
  }

  // Contador: cuántas faltan y cuántas ya vimos
  const pendientes = peliculas.filter((pelicula) => !pelicula.vista).length;
  const vistas = peliculas.length - pendientes;

  return (
    <>
      <h2 className="titulo-pagina">Mi lista</h2>
      <p className="subtitulo-pagina">Anota las películas que quieres ver y márcalas cuando ya las viste.</p>

      <section id="miLista" className="panel">
        <h3 className="subtitulo-tarjeta">Mis películas por ver</h3>

        {/* Campo y botón para agregar */}
        <div className="fila-agregar">
          <div className="campo-agregar">
            <label className="etiqueta-campo" htmlFor="nuevaPelicula">Película que quiero ver</label>
            <input
              id="nuevaPelicula"
              className="campo"
              type="text"
              placeholder="Escribe el título"
              value={nueva}
              onChange={(e) => setNueva(e.target.value)}
              onKeyDown={teclaEnCampo}
            />
          </div>
          <Button id="botonAgregar" texto="Agregar" clase="principal" alHacerClic={agregar} />
        </div>

        <p className="aviso-agregar">{aviso}</p>
        <p id="contadorLista" className="contador-filtro">
          Pendientes: {pendientes} · Vistas: {vistas}
        </p>

        {/* Si la lista está vacía mostramos un mensaje; si no, la lista */}
        {peliculas.length == 0 ? (
          <p className="lista-vacia">Tu lista está vacía. Agrega una película o búscala en «Buscar películas».</p>
        ) : (
          <ul className="lista-peliculas">
            {peliculas.map((pelicula, i) => (
              // La clase "vista" tacha el título
              <li key={pelicula.titulo} className={pelicula.vista ? "item-lista vista" : "item-lista"}>
                <input
                  id={"peli" + i}
                  type="checkbox"
                  checked={pelicula.vista}
                  onChange={() => marcar(i)}
                />
                <label htmlFor={"peli" + i}>{pelicula.titulo}</label>
                <Button texto="Eliminar" alHacerClic={() => eliminar(i)} />
              </li>
            ))}
          </ul>
        )}

        <p className="nota-lista">La lista se guarda en tu navegador: al recargar la página no se pierde.</p>
      </section>
    </>
  );
}

export default MyList;
