// Header.jsx · Cabecera común: logo, menú y botón de modo oscuro / claro.
// Recibe de App.jsx (props):
//   modoClaro   → true o false, para el texto del botón
//   cambiarModo → función del botón de modo
// El menú usa React Router: Link cambia la dirección sin recargar la página.

import { Link, useLocation } from "react-router-dom";

function Header({ modoClaro, cambiarModo }) {
  // useLocation dice en qué dirección estamos, por ejemplo "/cartelera"
  const ubicacion = useLocation();

  // Devuelve la clase del enlace: "activo" si es la página actual
  function claseEnlace(ruta) {
    if (ubicacion.pathname == ruta) {
      return "enlace-menu activo";
    }
    return "enlace-menu";
  }

  return (
    <header id="cabecera" className="bloque">
      <h1 id="logo">WikiMovie</h1>
      <nav id="menu">
        <Link className={claseEnlace("/")} to="/">Inicio</Link>
        <Link className={claseEnlace("/cartelera")} to="/cartelera">Cartelera</Link>
        <Link className={claseEnlace("/buscar")} to="/buscar">Buscar películas</Link>
        <Link className={claseEnlace("/mi-lista")} to="/mi-lista">Mi lista</Link>
        <Link className={claseEnlace("/entradas")} to="/entradas">Entradas y confitería</Link>
        <Link className={claseEnlace("/acerca")} to="/acerca">Acerca de</Link>
        <Link className={claseEnlace("/contacto")} to="/contacto">Contacto</Link>
      </nav>
      <button id="botonModo" onClick={cambiarModo}>
        {modoClaro ? "Modo oscuro" : "Modo oscuro / claro"}
      </button>
    </header>
  );
}

export default Header;
