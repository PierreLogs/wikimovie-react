// MyList.jsx · Página Mi lista (bloque B02).
// Por ahora es la maqueta: agregar, marcar y eliminar todavía no funcionan.
// Las 4 películas son de ejemplo; en el PR de la lista salen de un estado.
import "../styles/MyList.css";
import Button from "../components/Button.jsx";

function MyList() {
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
            <input id="nuevaPelicula" className="campo" type="text" placeholder="Escribe el título" />
          </div>
          <Button id="botonAgregar" texto="Agregar" clase="principal" />
        </div>

        <p id="contadorLista" className="contador-filtro">3 pendientes · 1 vista</p>

        {/* Cada película: checkbox, título y botón Eliminar.
            La clase "vista" la tacha. */}
        <ul className="lista-peliculas">
          <li className="item-lista">
            <input id="peli1" type="checkbox" />
            <label htmlFor="peli1">The Odyssey</label>
            <Button texto="Eliminar" />
          </li>
          <li className="item-lista">
            <input id="peli2" type="checkbox" />
            <label htmlFor="peli2">Avengers Doomsday</label>
            <Button texto="Eliminar" />
          </li>
          <li className="item-lista vista">
            <input id="peli3" type="checkbox" defaultChecked />
            <label htmlFor="peli3">Godzilla Minus Zero</label>
            <Button texto="Eliminar" />
          </li>
          <li className="item-lista">
            <input id="peli4" type="checkbox" />
            <label htmlFor="peli4">Mobland</label>
            <Button texto="Eliminar" />
          </li>
        </ul>

        <p className="nota-lista">La lista se guarda en tu navegador: al recargar la página no se pierde.</p>
      </section>
    </>
  );
}

export default MyList;
